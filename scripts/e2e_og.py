"""Link-preview cards: every theme renders, and the served /opengraph-image follows the admin's default theme
(saving a new default in /admin/theme changes it right away, no rebuild). Against `next start` on :3123
(INSECURE_COOKIES=1). Creates a throwaway admin and restores the default_theme row afterwards.
Run: ~/JobSearch/.venv/bin/python scripts/e2e_og.py
"""
import hashlib, os, secrets, subprocess, sys, urllib.request
from pathlib import Path
from playwright.sync_api import sync_playwright
from testdb import remove_user, sql, sql_value

BASE = os.environ.get("BASE", "http://localhost:3123")
ROOT = Path(__file__).resolve().parent.parent
EMAIL = "e2e-og@test.local"
PW = secrets.token_urlsafe(18)
fails = 0

def check(cond, msg):
    global fails
    print(("PASS " if cond else "FAIL ") + msg)
    fails += 0 if cond else 1

def png(path):
    r = urllib.request.urlopen(BASE + path)
    body = r.read()
    return r.headers.get("content-type"), hashlib.sha1(body).hexdigest(), body

cards = {}
for t in ["pop-art", "demo", "original"]:
    ctype, h, body = png(f"/og/{t}")
    check(ctype == "image/png" and body[:8] == b"\x89PNG\r\n\x1a\n" and int.from_bytes(body[16:20]) == 1200 and int.from_bytes(body[20:24]) == 630,
          f"/og/{t} is a 1200x630 PNG")
    cards[t] = h
check(len(set(cards.values())) == 3, "the three theme cards are different images")

before = sql_value("""SELECT value FROM "SiteSetting" WHERE key = 'default_theme'""")
subprocess.run(["npm", "run", "-s", "admin:create"], cwd=ROOT, check=True,
               env={**os.environ, "ADMIN_EMAIL": EMAIL, "ADMIN_PASSWORD": PW}, capture_output=True)
try:
    with sync_playwright() as p:
        b = p.chromium.launch(channel="chrome", headless=True)
        pg = b.new_page()
        pg.goto(f"{BASE}/login?next=/admin/theme")
        pg.wait_for_function("""() => { const b = [...document.querySelectorAll('button')].find(x => x.textContent.includes('Log in'));
            return b && Object.keys(b).some(k => k.startsWith('__reactProps')); }""")  # a click before hydration is lost
        pg.fill("input[name=email]", EMAIL); pg.fill("input[name=password]", PW)
        pg.click("button:text('Log in')")
        try:
            pg.wait_for_selector(".theme-default-form", timeout=15000)
        except Exception:
            print("login failed at", pg.url, pg.locator(".form-error").all_text_contents()); raise
        for t in ["demo", "original", "pop-art"]:
            pg.check(f"input[name=theme][value={t}]")
            with pg.expect_navigation(url=lambda u: "saved=1" in u):
                pg.click("button:text('Save default')")
            check(png("/opengraph-image")[1] == cards[t], f"after saving {t} as default, /opengraph-image is the {t} card")
        b.close()
finally:
    if not before:
        sql("""DELETE FROM "SiteSetting" WHERE key = 'default_theme';""")
    else:
        sql(f"""UPDATE "SiteSetting" SET value = '{before}' WHERE key = 'default_theme';""")
    remove_user(EMAIL)

print("ALL PASS" if fails == 0 else f"{fails} FAILED")
sys.exit(1 if fails else 0)
