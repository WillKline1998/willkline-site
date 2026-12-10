"""End-to-end test of member accounts against a local `next start` on :3123.

Covers what a stranger arriving from a social post goes through: finding Join on a
phone, signing up (reserved names, per-connection limit), the welcome note, the
persisted login lockout (and a password reset lifting it), the /account page
(name, password, delete account incl. uploaded files). Everything is removed afterwards.
Run: ~/JobSearch/.venv/bin/python scripts/e2e_accounts.py
(same DATABASE_URL for `npm run build`, `INSECURE_COOKIES=1 npx next start -p 3123` and this script)
"""
import json, os, secrets, time
from pathlib import Path
from playwright.sync_api import sync_playwright
from testdb import sql, sql_value

BASE = "http://localhost:3123"
ROOT = Path(__file__).resolve().parent.parent
OUTBOX = ROOT / "storage" / "outbox"
START = time.time()
M = {"name": "Cy Test", "handle": "e2e_cy", "email": "e2e-cy@test.local", "pw": secrets.token_urlsafe(12)}
EXTRA = [f"e2e-extra{i}@test.local" for i in range(4)]
PNG = ROOT / "public" / "covers" / "placeholder.png"
fails = 0


def check(cond, msg):
    global fails
    print(("PASS " if cond else "FAIL ") + msg)
    fails += 0 if cond else 1


def cleanup():
    for e in [M["email"], *EXTRA]:
        sql(f"""DELETE FROM "User" WHERE email = '{e}';""")
    sql("""DELETE FROM "RateLimit";""")  # local runs all share one "connection"


def signup(pg, name, handle, email, pw):
    pg.goto(f"{BASE}/signup")
    pg.fill("input[name=name]", name); pg.fill("input[name=handle]", handle)
    pg.fill("input[name=email]", email); pg.fill("input[name=password]", pw)
    time.sleep(3.2)
    pg.click("button:text('Create account')")


def error_or_url(pg):
    pg.wait_for_function("() => document.querySelector('.form-error') || location.search.includes('welcome')")
    return pg.locator(".form-error").inner_text() if pg.locator(".form-error").count() else pg.url


def reset_link(to):
    link = None
    for f in sorted(OUTBOX.glob("*.json")) if OUTBOX.exists() else []:
        if f.stat().st_mtime >= START:
            e = json.loads(f.read_text())
            if e["to"] == to:
                link = next(l for l in e["text"].splitlines() if "/reset?token=" in l)
    return link.replace("https://willkline.net", BASE)


def login(pg, email, pw):
    pg.goto(f"{BASE}/login")
    pg.fill("input[name=email]", email); pg.fill("input[name=password]", pw)
    pg.click("button:text('Log in')")
    pg.wait_for_function("() => document.querySelector('.form-error') || !location.pathname.startsWith('/login')")


previous_mode = sql_value("""SELECT value FROM "SiteSetting" WHERE key = 'wall_signups';""")
cleanup()
sql("""INSERT INTO "SiteSetting"(key, value) VALUES ('wall_signups', 'open') ON CONFLICT (key) DO UPDATE SET value = 'open';""")
try:
    with sync_playwright() as p:
        b = p.chromium.launch(channel="chrome", headless=True)

        # --- phones: the account corner of the menu is on screen and not under the THEME button ---
        for dev in ["iPhone 13", "iPhone SE"]:
            d = {k: v for k, v in p.devices[dev].items() if k != "default_browser_type"}
            pg = b.new_context(**d).new_page()
            pg.goto(f"{BASE}/"); pg.wait_for_function("Object.keys(document.querySelector('.menu-button')).some(k => k.startsWith('__reactProps'))")
            pg.click(".menu-button")
            join = pg.locator(".nav-foot a:text('Join')")
            join.scroll_into_view_if_needed()
            r = join.bounding_box(); t = pg.locator(".theme-cycler").bounding_box(); vh = pg.viewport_size["height"]
            clear = r["y"] + r["height"] <= vh and (r["y"] + r["height"] <= t["y"] or r["x"] >= t["x"] + t["width"])
            check(clear, f"{dev}: Join in the open menu is on screen and clear of the THEME button")
            last = pg.locator(".nav-menu li a").last
            pg.evaluate("document.querySelector('.nav-menu').scrollTop = 1e6")  # a thumb-flick to the end
            r = last.bounding_box()
            check(r["y"] + r["height"] <= min(vh, t["y"]) + 1, f"{dev}: the last menu item scrolls clear of the THEME button")
            join.click(); pg.wait_for_url("**/signup")
            check(pg.locator("h1:text-is('Join')").count() == 1, f"{dev}: tapping Join opens the sign-up page")
            for path in ["/signup", "/login", "/forgot"]:
                pg.goto(BASE + path)
                check(pg.evaluate("document.documentElement.scrollWidth <= innerWidth"), f"{dev}: no sideways scroll on {path}")
            pg.context.close()

        ctx = b.new_context(); pg = ctx.new_page()
        pg.goto(f"{BASE}/login")
        check(pg.locator("a[href='/signup']").count() >= 1, "login page offers sign-up while sign-ups are open")

        # --- sign-up guards ---
        signup(pg, M["name"], "admin", M["email"], M["pw"])
        check("reserved" in error_or_url(pg), "reserved handle (@admin) refused")
        signup(pg, "Will Kline", M["handle"], M["email"], M["pw"])
        check("reserved" in error_or_url(pg), "display name 'Will Kline' refused")
        signup(pg, M["name"], M["handle"], M["email"], M["pw"])
        pg.wait_for_url("**/wall?welcome=1")
        note = pg.locator(".admin-note").inner_text()
        check("Welcome, Cy Test" in note and pg.locator(".admin-note a[href='/account']").count() == 1, "welcome note greets by name and points to Account")
        check(pg.locator(f".nav-foot a[href='/wall/u/{M['handle']}']").count() == 1 and pg.locator(".nav-foot a[href='/account']").count() == 1,
              "nav corner shows @handle + Account when signed in")

        # per-connection limit: 3 accounts an hour (Cy was #1)
        other = b.new_context().new_page()
        results = []
        for i, e in enumerate(EXTRA[:3]):
            signup(other, "Extra", f"e2e_extra{i}", e, M["pw"])
            results.append(error_or_url(other))
            other.context.clear_cookies()
        check("welcome" in results[0] and "welcome" in results[1] and "connection" in results[2],
              "4th account from one connection in an hour is refused")
        check(sql_value("""SELECT count(*) FROM "User" WHERE email LIKE 'e2e-extra%';""") == "2", "only 2 extra accounts were created")

        # --- persisted login lockout ---
        anon = b.new_context().new_page()
        for _ in range(5):
            login(anon, M["email"], "wrong-password-xx")
        login(anon, M["email"], M["pw"])
        check("Too many attempts" in anon.locator(".form-error").inner_text(), "6th try (even the right password) is locked out")
        check(sql_value(f"""SELECT count FROM "RateLimit" WHERE key = 'login:email:{M['email']}';""") == "5", "lockout counter lives in the database")
        anon.goto(f"{BASE}/forgot"); anon.fill("input[name=email]", M["email"]); anon.click("button:text('Email me a reset link')")
        anon.wait_for_selector("[role=status]")
        anon.goto(reset_link(M["email"]))
        new_pw = secrets.token_urlsafe(12)
        anon.fill("input[name=password]", new_pw); anon.fill("input[name=confirm]", new_pw)
        anon.click("button:text('Save new password')"); anon.wait_for_url("**/login?reset=1")
        login(anon, M["email"], new_pw)
        check("/wall" in anon.url, "password reset lifts the lockout; new password logs in")
        M["pw"] = new_pw

        # --- /account: name, password ---
        acct = anon
        acct.goto(f"{BASE}/account")
        acct.fill("input[name=name]", "Will Kline"); acct.click("button:text('Save name')")
        acct.wait_for_selector(".form-error")
        check("reserved" in acct.locator(".form-error").inner_text(), "account: can't rename yourself to Will Kline")
        acct.fill("input[name=name]", "Cy Renamed"); acct.click("button:text('Save name')"); acct.wait_for_url("**saved=name")
        check(sql_value(f"""SELECT name FROM "User" WHERE email = '{M['email']}';""") == "Cy Renamed", "account: display name saved")

        second = b.new_context().new_page(); login(second, M["email"], M["pw"])
        acct.fill("input[name=current]", "not-it-at-all"); acct.fill("input[name=password]", "abcdefghijk"); acct.fill("input[name=confirm]", "abcdefghijk")
        acct.click("button:text('Change password')"); acct.wait_for_selector(".form-error")
        check("current password" in acct.locator(".form-error").inner_text(), "account: wrong current password refused")
        pw2 = secrets.token_urlsafe(12)
        acct.fill("input[name=current]", M["pw"]); acct.fill("input[name=password]", pw2); acct.fill("input[name=confirm]", pw2)
        acct.click("button:text('Change password')"); acct.wait_for_url("**saved=password")
        check(acct.locator("[role=status]").count() == 1, "account: password changed, this device stays signed in")
        second.goto(f"{BASE}/account"); check("/login" in second.url, "account: other devices are signed out")
        M["pw"] = pw2

        # --- delete account removes rows AND uploaded files ---
        acct.goto(f"{BASE}/wall"); acct.click("summary:text('Share something')")
        acct.fill("input[name=url]", "https://example.com/art"); acct.fill("input[name=title]", "Cy's find")
        acct.set_input_files("form.wall-form input[name=image]", str(PNG))
        acct.locator("form button", has_text="Post").first.click(); acct.wait_for_selector("text=Cy's find")
        key = sql_value(f"""SELECT "imageUrl" FROM "WallPost" WHERE title = 'Cy''s find';""").removeprefix("/uploads/")
        check(bool(key) and sql_value(f"""SELECT count(*) FROM "Upload" WHERE key = '{key}';""") == "1", "uploaded image stored")
        acct.goto(f"{BASE}/account")
        acct.fill("form:has(button:text('Delete my account')) input[name=confirm]", "someone_else")
        acct.fill("form:has(button:text('Delete my account')) input[name=password]", M["pw"])
        acct.click("button:text('Delete my account')"); acct.wait_for_selector(".form-error")
        check(sql_value(f"""SELECT count(*) FROM "User" WHERE email = '{M['email']}';""") == "1", "delete: wrong handle refused, account kept")
        acct.fill("form:has(button:text('Delete my account')) input[name=confirm]", "@" + M["handle"])
        acct.fill("form:has(button:text('Delete my account')) input[name=password]", M["pw"])
        acct.click("button:text('Delete my account')"); acct.wait_for_url("**/login?deleted=1")
        check(sql_value(f"""SELECT count(*) FROM "User" WHERE email = '{M['email']}';""") == "0", "delete: account gone")
        check(sql_value("""SELECT count(*) FROM "WallPost" WHERE title = 'Cy''s find';""") == "0", "delete: their posts gone")
        check(sql_value(f"""SELECT count(*) FROM "Upload" WHERE key = '{key}';""") == "0" and not (ROOT / "storage" / "uploads" / key).exists(),
              "delete: their uploaded image file is gone too")
        check(acct.locator(".nav-foot a:text('Log in')").count() == 1, "delete: signed out afterwards")
        acct.goto(f"{BASE}/account"); check("/login" in acct.url, "/account needs a login")
finally:
    cleanup()
    if previous_mode:
        sql(f"""UPDATE "SiteSetting" SET value = '{previous_mode}' WHERE key = 'wall_signups';""")
    else:
        sql("""DELETE FROM "SiteSetting" WHERE key = 'wall_signups';""")

print("ALL PASS" if fails == 0 else f"{fails} FAILED")
raise SystemExit(1 if fails else 0)
