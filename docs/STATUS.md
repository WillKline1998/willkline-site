# Status Log

Newest first. Every work session ends with an entry: what changed, what's verified, what's next.

## 2026-12-15 — THE BLACK BOX SUITE: the full v3 film at the bottom of each page (BI-013)
- Done: every Black Box page now ends with its approved v3 film, self-hosted, click to play with sound (`src/components/FilmPlayer.tsx`: native controls, playsInline, preload none, poster = the film's thumbnail, no autoplay/loop/mute, no heading, aria-label "<NAME> film", fixed 16:9). Plug-in pages: after "Under the hood", before the price line. Suite page: after "Where it's going", before the AI sentence, via a new `{{film}}` line in the body (`scripts/add-black-box-suite-lab.ts` + prod run). Files `public/lab/bbs/film/<film>-film.mp4` + `-film-poster.webp` (1280x720 H.264 + AAC 128k, 46.3 MB total, largest RETORT 10.8 MB; no WebM), rebuilt by `scripts/make-bbs-films.sh`. The silent loops stay where they were.
- Verified: lint, tsc, build; local Playwright (Chrome) on all seven pages × pop art/Original × 390/768/1366 (+ demo at 1366): film sits in the right place, CLS 0, no sideways scroll, 0 console errors, no 4xx, only the posters load before play (no MP4 request); keyboard Space plays it with sound (not muted), seeking uses Range 206 `video/mp4`; Lighthouse suite + RETORT 100 perf/a11y/best practices; screenshots reviewed.
- Live (deployed a481554, suite body updated on prod): curl shows the `<video preload="none">` on all seven pages, MP4s 206 `video/mp4` on Range, posters 200 `image/webp`; Playwright on willkline.net (pop art + Original, 390/1366) all OK, only posters requested; iPhone WebKit tap plays inline with sound. Headless Chrome ignores mouse clicks on native media controls (even on a bare test page); keyboard Space and play() work there.
- Next: Will's look. Undo: revert the commit and drop the `{{film}}` line (see DECISIONS).

## 2026-12-15 — THE BLACK BOX SUITE: a silent 6-second loop on each plug-in page
- Done: Will said to try short looping clips ("give that a shot"). Each of the six plug-in pages now has one silent loop under "What it does", from the approved v3 films' 6 s loops, with one plain caption sentence and a small Pause/Play link. `src/components/LoopClip.tsx` (muted, inline, no native controls, no audio track in the files, plays only while on screen, never under prefers-reduced-motion — then the poster still stays until Play; fixed 16:9 box). Files: `public/lab/bbs/video/<plug-in>-loop.mp4` (H.264 1280x720, faststart) + `.webm` (VP9) + `-poster.webp`, 5.6 MB in all, rebuilt by `scripts/make-bbs-clips.sh`; clip data + captions in `src/lib/black-box-suite.ts`. The suite page gets NO clip: the suite loop shows "All six: $20" in every frame, and new Lab elements carry no prices. No DB change.
- Verified: lint, tsc, build; local Playwright (Chrome) on the suite page + six pages at 390/768/1366: clips play muted from the mp4, pause off screen and resume on screen, Pause/Play works, reduced motion = paused poster + Play, CLS 0, no sideways scroll, 0 console errors, no 4xx; WebKit iPhone 13 emulation plays inline; pop art / Original / demo screenshots checked.
- Next: Will's reaction. Undo = revert the commit (see DECISIONS).

## 2026-12-14 — THE BLACK BOX SUITE: "Where it's going" closing section
- Done: Will asked for a closing bit on the suite's Lab page about where the project is going, justifying the In progress chip. New section before the AI sentence (add-script + prod run): the suite is released but still growing, and the directions being explored with no dates or promises: Black Box Modular, browser versions, Max for Live editions, Windows, new members. Chip kept ("BUILDING,LIVE"). Chrome extensions left out: no such idea exists in the plan or the Side Hustle Ideas notes.
- Verified: lint, tsc, build; local Playwright 390/768/1366 (0 sideways scroll, list markers, AI sentence still 15.12px), live curl + screenshot after the prod run.
- Next: nothing.

## 2026-12-13 — THE BLACK BOX SUITE: new tagline, "can't plan", smaller AI sentence
- Done: tagline heading is now "Make music with the part you can't plan." (was "Rethink how you play with sound, not recreate how you play with sound."); "in ways you didn't plan" → "in ways you can't plan" (add-script + prod run). The closing AI sentence is 0.9em of the prose (16.8 → 15.1px), still italic, same colour (one rule in globals.css, suite page only).
- Verified: lint, build; live Playwright at 1440 + 390 (sizes 15.12 vs 16.8px, 0 sideways scroll, In-progress chip unchanged), screenshots checked.
- Next: nothing.

## 2026-12-13 — THE BLACK BOX SUITE: one page per plug-in, pictures, bundle line
- Done: the suite's Lab page is short now (idea, six plug-in cards with thumbnails, "All six, $20 – get the suite on itch.io", where it comes from, ground rules, the AI sentence). Each plug-in has its own page, /lab/black-box-suite/{crank,reflector,haywire,retort,thresher,roygbiv}: name, hero still, What it does, 2–3 stills of different states with captions, Under the hood (checked against each repo README and itch kit), "$5.00 – get NAME on itch.io", prev / All six / next. THRESHER's page covers the effect and THRESHER Instrument. 27 WEBP pictures in public/lab/bbs/ from the itch kit's current stills (`scripts/make-bbs-images.py`). /lab/crank → /lab/black-box-suite/crank (308). Sitemap lists the six pages. Lab heroes get width/height hints (no layout shift).
- Verified: lint, build, e2e_admin ALL PASS (throwaway DB); Playwright sweep of the suite page + six pages × pop art/demo/Original × 390/1440: 0 sideways scroll, CLS 0, 0 console errors, every image loads with width/height + alt; responsive_audit (320/390/768/1366) 0 issues; header audit clean apart from the pop-art straddle "overlap" that every Lab page reports by design (HAYWIRE met the circle at 768px: names of 7+ letters now shrink to fit); Lighthouse (mobile) 100/100/100/100 on the suite page and THRESHER, CLS 0.
- Next: videos when the new demos are on YouTube (Will said pictures only for now).

## 2026-12-10 — Link-preview card in the site's real themes (pop art by default)
- Done: `/opengraph-image` (what iMessage/LinkedIn/Slack show for willkline.net) was a plain white card with an orange bar. It is now drawn in the admin's default theme (`getDefaultTheme()`, the same SiteSetting the layout reads), so today it's pop art: gridded #fffbe6 paper, lime nav slab with the circle/square/triangle mark, orange header band on a black rule with the blue Warhol bar under WILL KLINE, the pink poster circle hanging off the rule, white lede tag, 3px black-ruled cards with colour tops and hard offset shadows, black/lemon WILLKLINE.NET slab. Demo mode and Original Design have their own cards (demo = its molten washes frozen still + the gradient name and THEME pill; Original = Quiet Studio paper, sidebar, accent tick, soft cards). All three: /og/pop-art, /og/demo, /og/original. Cards live in `src/lib/og-card.tsx`; fonts are the site's Geist/Geist Mono TTFs in `assets/og/`.
- Verified: lint, tsc, build; `scripts/e2e_og.py` (3 cards are distinct 1200x630 PNGs; saving demo → original → pop art in /admin/theme changes `/opengraph-image` immediately each time) on a throwaway DB; live fetch after deploy.
- Note: already-sent previews and platform caches (LinkedIn/Facebook keep scrapes for days) don't change when the default theme changes; LinkedIn Post Inspector / Facebook Sharing Debugger force a re-scrape.

## 2026-12-10 (overnight) — Pre-launch QA pass (whole site except /cv)
- Found + fixed:
  - Lab entries with inline pictures (karlheinz, THE BLACK BOX SUITE) threw React hydration error #418 on every load: Markdown rendered `<figure>` inside `<p>`. Paragraphs holding an image are now a `<div class="md-p">` (also covers Writing).
  - Demo mode slid sideways on phones/tablets (+30–80px on /wall, /bio, /lab, /cleanup, /media; /cleanup pages at 768): the spinning backdrops poked past the edge. `.site-main { overflow-x: clip }` under demo, ≤1023px.
  - /cleanup on phones: "Pause spin"/"Flat map" sat on top of the map's attribution links; they're a row under the map now (desktop unchanged).
  - /recipes: a comment lost its opening `/*` in October, so the whole `.recipe-grid` rule was dropped (cards touched, no grid on desktop). Restored.
  - Pop-art titles crossing the band's black rule: 404 ("WRONG NOTE."), /forgot, /reset, and pages with a "← Back" link above the title (recipe, member page, Writing post, recipe/clean-up forms), where the byline/date was struck through by the rule. Back-link pages get a taller band (`--back-h`); recipe names, member names, Writing titles and the form titles shrink to fit like Lab names (`src/lib/title-fit.ts`, `.page-title.fit`).
  - Delete (Wall post, recipe, clean-up) and Report (Wall, recipe) were one tap with no undo; they now ask first (`ConfirmButton`, the browser's confirm). The Wall shows "Reported" after you report a post (it gave no feedback before).
  - Wall card dates were in UTC (evening posts showed tomorrow); the clean-up form defaulted to tomorrow's date in the evening. Both use America/New_York now.
  - Small tap targets on phones: home notice links and rail headings, songbook breadcrumbs (~16–19px tall) get padded hit areas.
  - Link previews: /music, /lab, /wall get their own descriptions (their ledes); member pages get "Name · Inspiration Wall" + a description. /favicon.ico 404'd; it now serves the icon.
  - e2e_dingdong failed at random on chord days (notes on the same beat fire in any order); it now compares beats in order and pitches per beat as a set.
  - Five Deezer album links were dead (Deezer dropped the albums: consumption, thoughts in isolation, THE ARTS, Senta, Close Your Eyes.). Removed from seed-data and from production (one-off script, not committed).
- Verified: lint, tsc, build; all 10 e2e suites pass before and after (e2e_wall/recipes/cleanup now accept the confirm dialog, and e2e_wall checks cancel + "Reported"); Playwright sweep of 32 pages × pop art/demo/Original × 375/390/768/1366: 0 sideways scroll, 0 page errors, 0 broken images; header audit of the fixed pages clean; responsive_audit.py 0 issues; member edge cases (60-char emoji name, 120-char unbroken title, 500-char note, `<script>` text, 100-char recipe name, cross-account edit → 404, logged-out redirects, report/save, delete account) on a throwaway DB, all test data removed.
- Left for Will: see the QA report (home "Accounts are open" notice vs. sign-ups still closed; very long user titles still wrap below the pop-art band; OG card still in the old orange design).

## 2026-12-09 (late) — Copy-edit pass over Will's own writing (CV excluded)
- Done (code, 76ae922): footer "last updated" is stamped at build time (was hard-coded "October 2026"); home rail labels an unreleased album "Coming soon" instead of "Latest release"; Wall lede; Cleanup "How it works" says end-trimming is the default (it's optional); Jitter chip says the visualizer didn't ship; lab add-scripts (karlheinz, DingDong, Black Box Suite) carry the same text fixes as prod.
- Done (prod data, one-off script, deleted): bio (bow sentence, Lab tense), bio/home photo alt text, 8 album liner notes (grammar/clarity only), 4 Lab bodies (karlheinz visualizer clarity, CRANK module list consistency, Lighthouse claim made accurate, willkline.net entry gains a "More corners" bullet), one media title (Chautauqua Institution).
- Verified: lint + build; local next start; live curl of every edited page after deploy.
- Open for Will: production `wall_signups` = "on" (not "open"), so /signup says closed while the bulletin says "Accounts are open"; BECOMING notice is labelled "New release".

## 2026-12-09 — Member accounts: public-launch pass
- Done: persisted abuse brakes (`RateLimit` table, migration `20261210005920_rate_limit`) for login (per email + per connection), sign-up (per connection; site-wide cap 20 → 60/h) and forgot-password; reset lifts a lockout. Reserved handles/names (no posing as Will). New /account page (name, password, delete account incl. uploads). Sign-up copy now describes the whole membership (Wall, recipes, Cleanup Map); welcome note links your page, recipe, clean-up and Account; nav corner shows "Log in · Join" when sign-ups are open and "@handle · Account · Log out" when signed in; login page only offers sign-up while open. Phone menu bug fixed: Log in/Log out were under the THEME button (iPhone 13) or unreachable below the fold (iPhone SE); the menu now scrolls and puts the account links first.
- Verified: lint/tsc/build; new `scripts/e2e_accounts.py` ALL PASS (phone menu reachability on iPhone 13/SE, no sideways scroll on auth pages, reserved names, per-connection sign-up limit, DB lockout + reset lifting it, /account name/password/delete incl. file removal); e2e_wall + e2e_admin ALL PASS; responsive audit 0 issues (now incl. /account); screenshots in pop art + Original Design inspected.
- Verified live (after deploy; prod migration applied, `RATE_LIMIT_SALT` set in Production): an iPhone-sized Playwright run on https://willkline.net with sign-ups opened for ~1 minute and admin emails muted: Join from the phone menu → sign-up → welcome → post → profile → log out → wrong password (counter row in prod DB) → /forgot → real reset email sent by Resend to its test inbox `delivered+…@resend.dev` (last_event = delivered; link read back through the Resend API) → new password (lockout cleared) → log in → delete account on /account. Afterwards: 0 test users/posts/RateLimit rows, both settings back to unset.
- Not changed: production `wall_signups` is still unset = CLOSED. Will opens it in /admin/wall when he's ready to post.
- Next: Will's call on opening sign-ups, a home-page notice announcing membership (his bulletin board), and whether he ever wants paid tiers (none built).

## 2026-11-30 — Lab: THE BLACK BOX SUITE gets full CRANK + REFLECTOR sections (shipped, $5 link each)
- Done: CRANK (No. 1) and REFLECTOR (No. 2) shipped on itch.io today. `scripts/add-black-box-suite-lab.ts` now gives both full sections (text follows the live itch.io listings; inline images = the listings' own screenshots in `public/lab/` — `crank-at-2-5.webp`, `reflector-stone-room/thorn/cathedral.webp` — plus the existing `crank-suite-at-11.webp`), each ending with one plain line "**$5. Get <NAME> on itch.io**". Status "In progress" + "Live"; description says CRANK and REFLECTOR are the first two. Products stay sections of the suite entry (Nov 29 rule), not their own Lab pages.
- Rule change (Will, Nov 30): a Lab entry MAY name the price and link the listing; still no embedded checkout/buy widget or "economic decision-making" (DECISIONS.md; header comments of every lab script updated).
- Parked, NOT on main: a commerce page `/black-box-suite` with itch.io's official embed widgets (branch `shop-itch-widget`), ready if Will wants a shop page.
- Verified: script run twice on a throwaway DB (add, then update); local `next start` with screenshots (pop art / Original, 1366 / 390): no iframes on the Lab page, both $5 links, images 200, no sideways scroll; live checks after deploy + prod script.

## 2026-11-29 — Lab: CRANK re-shot full-window with the suite header
- Done: new inline CRANK image `public/lab/crank-suite-at-11.webp` (900×639, natural aspect) = the WHOLE plugin window at crank 11, header "THE BLACK BOX SUITE / NO. 1" visible (only the macOS title bar cut). Captured in Max `vst~` with the suite-header build (`~/Projects/crank/juce-ui/tests/hosttest_labshot.maxpat`, 220 Hz tone in, no dac~); source `~/Projects/crank/juce-ui/screenshots/suite_crank_11_maxhost.png`. Crank 11 = strain 110%, cracks across the knob and strain panel, glitched scope (Will's favourite "gets crazy" state). The old header-cropped `crank-at-11.webp` is removed. Built by `scripts/make-lab-images.py`; Markdown in `scripts/add-black-box-suite-lab.ts` (re-run against prod).
- Verified: new image 200 image/webp live (byte-identical) before the prod script ran; live /lab/black-box-suite references only `crank-suite-at-11.webp` (plus the hero lockup), no `crank-at-11.webp`.

## 2026-11-29 — Lab: karlheinz hero is the main window with five tracks
- Done: Will found the FX-rack hero bland and asked for the main window with a few more tracks. The existing shot (05) had only one track, so I took a new one in Live: the disposable `kh_release_test.als`, sequencer window open, four drum tracks at 4/3/5/7 beats (16/12/10/14 steps) plus a synth pad on a free 5.5 s loop, captured while playing (playheads, sync rings, "every 38 min 30 s" countdown). Source: `~/Projects/karlheinz-release/shots/08_sequencer_5_tracks_in_live.png`; the set wasn't saved and Live went back to `polymeter_test` (both .als files byte-identical to their backups).
- Done: hero/card/og:image = `public/lab/karlheinz-tracks.webp` (the window body, exactly 16:9, no padding). The FX rack is kept as an inline image at the end of the Effects section (`karlheinz-fx.webp`, natural aspect, no longer padded to 16:9). The old one-track inline image is replaced by a crop of the new SYNC strip (`karlheinz-sync.webp`) in "When it all lines up". `karlheinz.webp` and `karlheinz-sequencer.webp` are removed. Built by `scripts/make-lab-images.py`; text in `scripts/add-karlheinz-lab.ts` (re-run against prod).
- Verified: eslint on the script; images 200 image/webp live before the prod script ran; live /lab/karlheinz has hero `karlheinz-tracks.webp`, og:image the same, inline sync/fx/creature images, and no reference to the old files; /lab card thumbnail is `karlheinz-tracks.webp`. I didn't run a full build: no app code changed, and another session was editing the same working tree at the same time.

## 2026-11-29 — Pop art: Lab entry titles sit inside the colour band again; header audit covers Lab entries
- Done: root cause = the band is a fixed-height `.site-main` background sized for pages that open with their title; Lab entries stack "← Lab" + status chips above it, so the title crossed the black rule at EVERY width (e.g. bottom 178px vs band 132px at 1366), not just ≤1024 — the audit only checked the band under 1080px and never visited /lab/[slug]. Now the back link + chips are one `.lab-meta` row (side by side in pop art; the back link is black, since accent blue on the blue band was ~2:1) and pop art's band on Lab entries is taller by that row (`--lab-meta-h`). The poster circle follows the band (`--circle-y`), unchanged on every other page.
- Done: `scripts/header_audit.py` crawls every `/lab/<slug>` linked from /lab, checks "title past band" at all widths (was <1080 only), reads `--band`/`--circle-y` as real lengths.
- Verified: new audit FAILS on the old code (every Lab entry, pop art, all widths) and reports 0 header issues with the fix (11 pages + 4 Lab entries × 3 themes × 320–1600); Lab titles now clear the rule like Songbook does (2px at ≥768, 28px on phones); screenshots at 390/768/1024/1280 in pop art, demo mode and Original Design inspected (demo/Original unchanged); lint/build; live check after deploy.
- Next: CRANK's UI header now reads "THE BLACK BOX SUITE / NO. 1", so the Lab screenshot no longer needs cropping below it (re-shoot via `scripts/make-lab-images.py` when convenient).

## 2026-11-29 — Lab: THE BLACK BOX SUITE replaces the CRANK page; images on Lab entries
- Done: the CRANK teaser is now **THE BLACK BOX SUITE** (`/lab/black-box-suite`, `scripts/add-black-box-suite-lab.ts`, renamed from add-crank-lab.ts; the run moved the row from slug `crank`). Copy: the tagline and mission (Will's words), where it comes from (the MicroKorg patch, mastery calcifying, karlheinz's visualizer as the first try), ground rules so far (honest job, bounded, always get home, seeded/recallable), then "No. 1: CRANK" as a short teaser with a CRANK-at-11 screenshot. `/lab/crank` 308s to it (`next.config.ts`). Chips unchanged: RNBO, JUCE, Max/MSP. No price/store/commerce anywhere.
- Done: Lab images. New LabProject `imageUrl`/`imageAlt` (migration `20261129213620_lab_image`), card thumbnail + detail hero + og:image, admin fields. Files in `public/lab/` (built by `scripts/make-lab-images.py`): THE BLACK BOX SUITE = brand horizontal lockup (downward-triangle mark, v1.1) on slate; karlheinz = its effects rack, plus the main window and an early creature sketch inline in the body (`scripts/add-karlheinz-lab.ts`); Headroom = its README widget shot; DingDong = its own happy face art; willkline.net = a live capture of the home page (`scripts/set-lab-images.ts` sets those three). Woodshed: none (private repo, unannounced teaser).
- Done: long Lab names shrink to stay on one line (`--title-fit` on the h1 when the title is >7 characters; all three themes).
- Verified: tsc/lint/build; scripts run twice on a throwaway DB seeded with the old crank row (move, then update); local next start: /lab/crank 308 → /lab/black-box-suite, images served, cards + heroes render (screenshots inspected); responsive audit 0 issues on the Lab pages; header audit shows no title wraps. Known, pre-existing: in pop art every Lab detail title sits a little past the colour band at ≤1024px (the "← Lab" link and status chip sit above it); the header audit doesn't cover /lab/[slug].
- Next: when the brand mark changes again, re-run `scripts/make-lab-images.py` and push. CRANK's UI header still reads "THE BLACK BOX LINE / NO. 1" (Will's open call in the charter), so the Lab screenshot is cropped below it; if the string changes, the full window can go back in.

## 2026-11-29 — Lab: karlheinz full write-up; CRANK coming-soon teaser
- Done: the "polymetric sequencer" teaser is now **karlheinz** (always lowercase): a full snapshot write-up (what it is, metric vs free time, the SYNC line-up readouts, audio + drum-machine tracks and the macro row/varispeed, the region editor with zero-crossing snap, per-track FX, Live integration/automation/autosave, the Jitter visualizer creature, how it's built, what's left before release). `scripts/add-polymeter-lab.ts` → `scripts/add-karlheinz-lab.ts`; its first run moved the row from slug `polymetric-sequencer` to `karlheinz` (same id/sortOrder), and `next.config.ts` 308-redirects `/lab/polymetric-sequencer` → `/lab/karlheinz`. New **CRANK** entry (`scripts/add-crank-lab.ts`, upsert, In progress, no link) in the same minimal teaser shape karlheinz's card had before. LabProject has no comingSoon field; "coming soon" stays in the copy + BUILDING status (Woodshed/polymeter precedent). New TECH registry entries (text only, no logos): Max for Live, Jitter, RNBO, JUCE. Chips: karlheinz = Max/MSP, Max for Live, Jitter; CRANK = RNBO, JUCE, Max/MSP (no AI-tool chips, per the workbench rule).
- Verified: tsc/lint/build; both scripts run twice on a throwaway DB seeded with the old polymeter row (move, then update; CRANK add, then update); local `next start` renders both pages + chips and the old URL 308s; prod scripts run and live /lab, /lab/karlheinz, /lab/crank checked with curl.

## 2026-11-21 — Pinned theme button; CV/header definition; bio heading scrolls, photo stays
- Done (queue #9): the THEME button left the sidebar/phone menu and is rendered once by the root layout as a `position: fixed` button with a fixed box (172×52 desktop, 172×48 phone) at ONE spot: the foot of the sidebar column on ≥768px (left computed from the centred shell; `scrollbar-gutter: stable` keeps the maths identical on short and long pages), bottom-left (thumb zone) on phones. Themes only dress it; size/position are theme-independent, so you can click-cycle with the mouse parked. The sidebar reserves room at its foot (pop art's circle/square/triangle moved up above it); phones reserve footer padding so page ends clear it.
- Done (queue #10): CV contact links are a defined strip (space above, hairlines, 40px tap rows; pop art dresses it as a white boxed tag below the band) instead of hugging the title / running into pop art's band rule. Header audit across 11 pages × 3 themes × 320/390/768/1024/1366/1600 fixed: pop-art titles wrapping across the band rule (Songbook/Cleanup/Wall at 768–1100, Wall/Cleanup on phones) and titles hitting the poster circle at 768 (Home/Recipes/Bio) — titles now shrink to their room via `--title-fit`; bio's text column was squeezed to ~150px at 768 (photo column now `clamp(180px, 34%, 300px)`).
- Done (queue #11): bio photo alone is sticky (`--bio-photo-top` = natural top = sticky top, frozen from the first pixel); the heading sits atop the text column and scrolls with it. The sticky `.bio-band` is gone — pop art's band is the ordinary scrolling band and the photo is pinned just below it.
- Verified: tsc/lint/build; e2e_theme 72 checks (new: identical button rect across 4 pages × 3 scroll positions × 6 presses at desktop/laptop/phone/small phone, six presses with an unmoved mouse; bio heading moves pixel-for-pixel with the text while the photo stays at every step, all themes); e2e_media_bio bio checks rewritten for the new behaviour; all suites; responsive audit; header audit script 0 issues.

## 2026-11-21 — Theme service: pop art / demo mode / Original Design; admin default theme
- Done: the sidebar demo toggle is now a theme cycler (`ThemeCycler`, same spot): "THEME <name> ↻", each press advances pop art → demo mode → Original Design → pop art; aria-label names the next one. `data-theme` on `<html>` replaces `data-mode`. Registry `src/lib/themes.ts` (ids pop-art/demo/original, display names, cycle order); client service `src/components/Theme.tsx` (useSyncExternalStore over localStorage `wk-theme`; `useDemoMode()` kept for the demo components); a tiny boot script in `<head>` applies the stored choice before first paint (no flash). The old `wk-demo-mode=on` key still means demo mode and is retired on the next press.
- CSS: the redesign was purely additive, so the unscoped foundation IS the Original Design (Quiet Studio: a diff against `pre-bauhaus-redesign` shows every rule from the tag still present and unchanged — only comments differ — plus later feature rules). Pop art = the Bauhaus block rescoped from `html:not([data-mode=demo])` to `html[data-theme="pop-art"]` (its colour tokens moved off `:root` into that block; palette names stay global). Demo mode = the existing layer, rescoped to `[data-theme="demo"]`; it sits on the Original Design foundation, exactly as it always did (pop art rules never applied under demo). One fix: demo's "Live" lab chip was dark green on brown (~2:1) → #9be37a.
- Admin: /admin/theme (new tile on /admin) picks the default theme for anyone without their own choice: SiteSetting `default_theme` (unset = pop art). The root layout renders it into `<html data-theme>`; saving revalidates the whole site (`revalidatePath("/", "layout")`, intentional). A visitor's own cycler choice (localStorage) beats it. Later: per-user startup themes for logged-in users.
- Verified: tsc/lint/build; new scripts/e2e_theme.py (cycle order, storage, reload, pre-paint, legacy key, bio sticky column in all three themes + pop art's band, admin default in a fresh context, choice beats default, forged value refused, no hydration errors) ALL PASS plus every other suite; screenshots docs/mockups/themes/ (home/bio/lab/songbook × 3 themes × desktop/phone, bio scrolled, phone menu) inspected.

## 2026-11-21 — Music: REVELATION (coming soon); polymetric sequencer loses the Claude Code chip
- Done: `Album.comingSoon` (migration 20261122025841_album_coming_soon, default false). A coming-soon release shows a "Coming soon" badge (lemon sticker on the /music card, chip next to the kind on its page), "Not out yet. Links land here on release day." instead of listen links, and the generic `public/covers/placeholder.png` ("NO COVER YET") whenever `coverUrl` is null (`PLACEHOLDER_COVER` in lib/music.ts; not used as the link-preview image). Admin /admin/music has a "coming soon" checkbox. REVELATION added via scripts/add-revelation-album.ts (create-or-refresh; sorts first; 10 titles-only tracks; never overwrites cover/links/notes). Release day: set coverUrl + links, untick coming soon. Album page titles now shrink to fit their longest word (`--fit` + container query) instead of breaking mid-word (CONSUMPTION, THOUGHTS IN ISOLATION were already breaking).
- Done: Claude Code dropped from the polymetric sequencer's tech list (Will's rule: the workbench isn't the artwork). The Claude Code TECH registry entry is now unused but kept.
- Verified: tsc/lint/build; new scripts/e2e_music_coming_soon.py ALL PASS; e2e_admin ALL PASS; responsive audit 0 issues (incl. /music/revelation, /music/consumption); no mid-word title breaks across all 15 album pages at 1366/390/320; screenshots docs/mockups/revelation-*.png.

## 2026-11-21 — Paper ground back; bio header band sticks with the frozen column
- Done: page ground reverted to warm paper #fffbe6 with the faint dark 1px/32px grid (#11111108), as at 3a85dd3; everything else from the rebalance (lime sidebar/footer/bands, lemon accents, --accent/--muted) stays. Bio: the sticky heading+photo column still worked mechanically, but the redesign paints each section's colour band (and circle) as a `.site-main` background, which scrolls — so the frozen "BIO" + photo floated on the grid once the band left, and the first lines of text scrolled up out of the band. On wide screens with a photo the bio now renders a real sticky `.bio-band` (pink band + lime circle, z 1) that stays with the frozen column (z 2); the text starts under the band and slides beneath it. `.site-main` band is off for that page only; phones unchanged.
- Verified: tsc/lint/build; e2e_media_bio (2 new band checks), e2e_recipes, e2e_songbook ALL PASS on a throwaway DB; responsive audit 0 issues; desktop (820/1000/1366, top/mid/bottom) + phone screenshots inspected.

## 2026-11-21 — Lab: multiple status chips; polymetric sequencer entry
- Done: `LabProject.status` is now a comma-separated list (same convention as `tech`, no migration), so a project can show "In progress" AND "Live". `LabStatus` renders one chip per value (`.lab-statuses` row); the admin edit form uses checkboxes instead of a select. DingDong → `BUILDING,LIVE` (scripts/add-dingdong-lab.ts). New entry "polymetric sequencer" (lowercase on purpose, In progress, no live link) via scripts/add-polymeter-lab.ts (upsert). New tech chips Max/MSP and Claude Code with Simple Icons logos (max.svg, claude.svg). An all-lowercase lab title keeps its case on the detail page (`.page-title.as-written`).
- Verified: tsc/lint/build; scripts proven on a throwaway DB (add + re-run update); Playwright lab check; e2e_admin ALL PASS (now also round-trips two ticked statuses).

## 2026-11-21 — Bauhaus Pop colour rebalance
- Done: Will asked for more punch, more greens/blues, less yellow. Page ground #fffbe6 paper → saturated sky blue #7ab6ff with a white 2px grid; sidebar lemon → lime; footer text lemon → lime; songbook band lemon/pink → lime/blue; bio circle lemon → lime; CV/writing band lemon → blue/lime; music/media circles → blue; 5th card stripe lemon → blue (4th → lime); first chip lemon → pale blue; tech logos lime. Lemon kept as accents (label text on black slabs, active filters, badges, button hover). --accent #00338c (5.4:1 on ground), --muted #3f3230 (5.8:1).
- Verified: tsc/lint/build, all 7 e2e suites + responsive audit (0 issues), desktop+phone screenshots.

## 2026-11-21 — Bauhaus Pop redesign (normal mode)
- Done: new design layer in globals.css ("Bauhaus Pop" block after the old Quiet Studio rules). Palette from Will's coolors set: pink #e56399, tangerine #fba00e, blue #056bf0, lime #89bf4a, lemon #fff25e, taupe #7a6563 (darkened to #5e4c4a for muted text), ink #111, paper #fffbe6. Square corners, 3px black rules, offset black block shadows, heavy uppercase titles with a Warhol offset colour bar, black-slab section labels, lemon sidebar with circle/square/triangle, per-section colour band + circle drawn as .site-main backgrounds (NOT pseudo-elements: an isolated stacking context trapped the photo viewer under the sticky nav). Card top bands cycle orange/pink/lime/blue/lemon. Decorative rules scoped to html:not([data-mode="demo"]); demo mode unchanged.
- Tests: e2e_recipes/e2e_cleanup/e2e_songbook h1 checks use text_content() (titles are text-transform: uppercase, which inner_text reflects).
- Verified: tsc, lint, build; responsive_audit 0 issues; e2e admin/media_bio/recipes/wall/dingdong/cleanup/songbook ALL PASS; Playwright screenshots desktop+390px reviewed.
- Revert: `git reset --hard pre-bauhaus-redesign` (tag) then force-push, or `git revert` the merge.

## 2026-11-15 — Songbook demo: no '+N more' for a barely-overflowing catalogue; transparent fold
- Done: `bubbleCap(total, phone)` in lib/songbook.ts = max(20, min(total, 24)) desktop / max(12, min(total, 14)) phone, total = distinct artists + sub-folder bubbles. Prod Covers (22 clusters) now shows all 22 on desktop. Min radius one notch smaller (36/28 desktop, 28/22 phone floors); the 40%-of-screen room check is unchanged.
- Done: the '+N more' bubble is the ONLY non-click-through circle (pointer-events auto, tabindex, role=button; others aria-hidden). Hover / tap on bare background / keyboard focus opens a popover ("Artist · count"), Escape or outside click closes. Hit test is geometric on document pointer events (the layer sits behind the page) and ignores links/buttons, so content stays clickable. Discs are now positioned before the first frame.
- Verified: tsc, lint, build, e2e_songbook 99/99 (5 consecutive green runs locally): 22-cluster fixture no fold; 30-cluster fixture folds at 24, popover lists folded names, Escape/outside/focus, phone tap, phone cap 14, no-jank smoke test.
- Next: the phone shows '+9 more' for prod Covers (cap 14) — by design; revisit if Will wants more on phones.

## 2026-11-15 — Songbook: Covers artists split in prod; folder-aware demo mode
- Done: `songbook-split-artists.ts` now needs `--folder <id>` and only touches that folder's DIRECT songs. Ran on prod Covers: 70 songs split (Black Sabbath - Changes … Tom Waits - Come On Up To The House); Hymns/Christmas/Originals untouched; slugs unchanged; counts 8/71/6/3 before = after.
- Done: /songbook demo mode is per folder. `BUBBLED_FOLDERS` (page.tsx, today ["Covers"]) get artist circles for the folder's own songs + one 📁 circle per sub-folder; every other view (root, search, Hymns, Christmas, Originals, any new folder) gets DemoBounce ghosts on the search/filter/folder controls.
- Verified: tsc, lint, build, e2e_songbook 89/89 (scope guard, Covers bubbles + folder bubbles, ghosts on Hymns/Christmas/Originals/root/search, click-through, phone, reduced motion).
- Next: tiny phone circles can clip long names (e.g. "Christmas" at minimum size).

## 2026-11-15 — Songbook: artist editing, save feedback, flat root, demo artist circles (branch songbook-artist-move, NOT merged)
**Done (code)**:
- Artist + title per song: uploads take the title from the file name, and "Artist - Title.pdf" also fills the artist (a checkbox turns that off). `src/app/admin/songbook/SongEditor.tsx` edits title / artist / "No artist" / folder / notes / visible. The admin list says "No artist" when it's blank. The public song page shows the artist under the title. Search already matched artist.
- Save bug: the old uncontrolled form reset after the server action, so the folder `<select>` snapped back to the old folder with no message, and the move looked like it had failed. The editor is now controlled. `updateSong` returns the saved values, Save goes Saving… → Saved ✓, a move says "Moved to X" with a link, and errors show in red.
- `scripts/songbook-flatten-root.ts`: dry run by default, `--apply` in one transaction. Covers and Originals move to the root (Hymns rides inside Covers), loose songs go into Covers, and the empty "Will Standards" node is deleted. Rolls back if the song count or any song's folder path changes. Re-running is a no-op.
- `scripts/songbook-split-artists.ts`: optional one-off that splits "Artist - Title" titles on existing songs. Never run.
- Demo mode: `src/components/ArtistBubbles.tsx`, one circle per artist (area ∝ songs, radius clamped 40–120px, or 30–72 on phones), wall bounce + elastic disc-disc collisions, ≤20 circles (≤12 on phones; extras fold into "+N more"), click-through, paused on hidden tabs, static legend under reduced motion.
- `e2e_songbook.py` extended for all of the above. It now refuses to run unless DATABASE_URL names a `*_e2e` database, because its clean-up wipes the Song table.
**Not verified**: in this session nothing could be executed (tsc, lint, build, prettier, unit tests, e2e, screenshots were all blocked by tool permissions). Not merged, not pushed, production migration NOT run.
**Next**: run tsc / lint / build / prettier / `scripts/test_songbook.ts` / `e2e_songbook.py` (throwaway DB) / responsive audit. Then merge, push, run `songbook-flatten-root.ts` against prod (dry run first, record counts), and curl-check /songbook.

## 2026-11-13 — DingDong gift box + requests trough (branch dingdong-gifts)
**Done**:
- Schema (additive): `DingDongGift` (words[], visitorHash, status pending/ignored/processed, importance), `DingDongWant` (word, reason, status pending/granted/declined, grantedAt), `DingDongDay.giftNote`.
- /dingdong "Leave DingDong a word": tabs + tappable chips from `src/lib/dingdong-vocabulary.json` (66 words, the one file to edit). 1–3 words, no free text. The server action re-checks every word against the list (the v0 injection defence), allows 3 gifts per visitor per day (sha256 of IP + NY date + salt, raw IP never stored), caps all gifts at 400/day, and has a honeypot. Copy: "He reads a few gifts each morning and might ignore yours. He's picky."
- "DingDong asks for…" trough: his pending asks with his reason, granted ones marked "✓ given <date>". Hidden while empty. Day cards show "about your gifts: …" when he wrote one.
- /admin/dingdong (requireAdmin): grant/decline/undo, gift counts. CLI for Hermes: `scripts/dingdong-want.ts list|grant|decline|reopen <word|id>` (prod: source ~/.config/dingdong/prod.env).
- Engine (spike dingdong.py + daily.sh): daily.sh pulls ≤3 pending gifts plus want statuses (`scripts/dingdong-gifts.ts pull`) into inbox.json. The prompt gets them as JSON data. The model scores each 1–10, and code does the rest: only 1 gift/day may score >5, scores under 4 are "ignored", notices fade ×0.9 a day, and a want fires at score ≥20 from ≥3 gifts on ≥2 mornings (max 3 open, cooldown after a decline). The model then writes the one-line ask. Grants flow back into state.json (`have`, memories, "good news" in the prompt). Results return through the day file's `gifts` block; the importer applies it idempotently (deterministic want ids). Unread gifts stay pending.
**Verified**: tsc, lint, build, prettier. e2e_dingdong.py ALL PASS (72 checks, 35 new: empty tables, all 66 chips, no text field, a store, a 3-word cap, forged "free text attempt" and an injection string refused server-side with nothing stored, a forged 5-word gift refused, the 4th gift rate-limited while another visitor still gets through, the pull skipping a bad row, the trough with pending + granted-with-date, the admin gate redirect, an admin grant reflected on the page, the CLI, a 44px phone tap target, no sideways scroll). A real GLM digest in a throwaway DB: he scored flute+lullaby 4, disco 1 (ignored), thunder+spooky+tuba 5, and with a pushed-up flute score asked for it. After the grant, day 12's diary mentioned the flute. Resilience: missing, corrupt or hostile inbox → normal day, no crash; a fallback day leaves gifts pending.
**Not verified**: real iOS Safari tap feel, the production cron's first real gift morning, x-real-ip behaviour on Vercel (expected per Vercel docs).

## 2026-11-12 — Ding Dong studio viewer (branch dingdong-studio)
**Done**: a "window into his studio" at the top of /dingdong (src/app/dingdong/Studio.tsx). The owner's 9 face SVGs are in public/dingdong/, unchanged. Ding Dong wanders a small dark room on one rAF-driven transform. The loop pauses when the tab is hidden or the room is offscreen; under reduced motion he holds a static pose. He hops on each note. His face comes from `studioMood()`: liked → happy, disliked → confused, unknown → neutral, broken/fallback/no day → asleep (neutral). While "Listen in" loops today's tune the face is "singing". Sound is muted by default, Tone.start runs inside the tap, and notes use look-ahead scheduling on the audio clock. Research with citations: docs/RESEARCH-dingdong-studio.md (zero new deps; compared against PixiJS, Lottie, Rive and GSAP).
**Verified**: tsc, lint, build, prettier (140 cols). e2e_dingdong.py ALL PASS (31 checks). Covered: asleep when the newest day is broken, the happy mood face, face SVGs return 200, he moves, sound muted by default, singing on Listen in, a second pass of all 8 notes exactly one bar later, the audio isn't silent, back to happy on stop, static under reduced motion, no sideways scroll at 390px, 44px tap targets, no layout shift, no JS errors. Screenshots: docs/mockups/dingdong-studio-{desktop,phone}.png.
**Not verified**: real iOS Safari (silent switch, audio unlock), frame cost on low-end phones, loop drift over long runs (only a few passes tested).

## 2026-11-12 — Ding Dong Phase 1: public /dingdong life feed (branch dingdong-phase1)
**Done**:
- `DingDongDay` model + additive migration. `scripts/import-dingdong-day.ts` upserts the spike's day JSON files by day number (idempotent). The 9 spike days are backfilled to production.
- /dingdong: a feed with the newest day first. Each day shows its diary line, a stage badge, the taste note (subtle, italic), a Play button and a small step grid that lights up as it plays. Above the feed sit the current ear stage and a "What is this?" explainer. Tone.js 15.1.22 (MIT) comes from the jsDelivr CDN. Notes are scheduled directly on the audio clock, with no shared Transport. Tone.start() runs inside the tap, for iOS. `readPattern()` validates the stored JSON; a broken pattern shows the diary with "This day's tune got lost". The page is read-only and never calls the AI. The nav, home cards and sitemap get it through sections.ts.
- Cron: `~/Projects/dingdong-spike/scripts/daily.sh` runs the importer over all day files after each morning's run, against `~/.config/dingdong/prod.env` (chmod 600, holds only the DATABASE_URL vars from `vercel env pull`). An import failure is logged and gets retried the next day; the local JSON files stay as the backup.
**Verified**: tsc, lint, build. `scripts/e2e_dingdong.py` ALL PASS on a throwaway DB: 9 days newest first, diary and badge text, the Tone notes, pitches and timing for every day match the stored pattern, the audio is non-silent, a malformed-pattern day still renders, no page errors or 5xx, and at 390px there's no sideways scroll and the Play button is 44px. Screenshots: docs/mockups/dingdong-{desktop,phone}.png.
**Next**: Will listens on a real iPhone (silent-switch behaviour is untested).

## 2026-11-07 — Bio freeze, demo backdrops + DVD bounce, homepage picture (branch demo-chaos-homephoto)
**Done**:
- Bio: the sticky `top` now equals the column's resting offset (2.5rem page padding, from 768px), so the heading and photo never move. Before, top was 1.5rem against 2.5rem padding, so it drifted about 16px, and the old 760px breakpoint sat below the 768px padding change.
- Demo mode: the Lab's rotating conic backdrop now also appears on lab project pages (plus a slow tilting card), behind the Bio heading and photo, and behind the Media photo grid.
- Lab chips: removed the dotted underline (the help cursor stays).
- Demo mode on /recipes: DemoBounce.tsx is a DVD-screensaver layer. Each filter and sort button spawns a back shape that bounces off the viewport walls. A faint "floater" joins every 6s (capped), and speed slowly builds. Fixed, z-index -1, pointer-events none. Uses rAF, pauses when the tab is hidden, and is off under reduced motion.
- Homepage: optional picture between the intro and the first bulletin post (SiteSetting `home_photo`/`home_photo_alt`, file in Upload). It is managed at /admin/home and shares the bio photo's save/replace/remove action. It renders nothing when empty. No schema change was needed.
**Verified**: tsc, lint, build. e2e_media_bio ALL PASS (41 checks; sticky tolerance tightened to <1px, plus homepage-slot checks). Demo screenshots checked. Clicks on recipe sort buttons still work with the bounce layer.
**Next**: Will checks on iPhone Safari.

## 2026-11-07 — Polish: Bio, photo viewer, Lab chips, demo cursor (branch polish/bio-media-lab-demo)
**Done**:
- Bio: the entire left column (the "Bio" heading and the photo) is sticky on wide screens; only the text scrolls. Phones get one column, with nothing sticky.
- Photo viewer: the photo opens as large as fits the screen with breathing room, all four corners in frame. Click-to-zoom is gone. The scroll wheel zooms smoothly toward the pointer with no modifier key, eased per frame. Pinch zooms on touch, drag pans, and swipe changes photos when not zoomed. Clicking off the picture, the ✕ or Escape closes it at any zoom.
- Lab chips: rebuilt as Wikipedia-style preview cards (logo, name and a 2–3 sentence blurb). The card is portalled to <body> and absolutely positioned, so there's no reflow and the chips don't move. This fixes the bug where the page body flashed over itself. Opens on hover/keyboard focus/tap; closes on leave, outside click or Escape. The TECH registry now has a blurb for all 22 techs (the standard for every Lab entry), and unknown techs render as plain labels instead of disappearing. Logos come from Simple Icons (CC0), stored in public/tech/; Neon and Playwright have none there, so their cards are text-only.
- Demo mode: removed `cursor: none`, so the system cursor is always visible. Added a working sparkle trail (DemoCursor.tsx: one fixed, click-through layer, mouse/pen only, capped, off under reduced motion). Removed the old cursor/overlay pseudo-elements that were overriding the backdrop. Fixed a duplicate `@keyframes wk-drift` that was silently replacing the backdrop drift. The psychedelic styling is otherwise unchanged.
**Verified**: tsc, lint and `next build` clean. e2e_media_bio ALL PASS (34 checks, updated for wheel zoom, fit-in-frame and sticky heading+photo), run against a throwaway migrated DB. An ad-hoc Playwright chip/cursor check passed: 22 chips in normal and demo mode, with one card each, no chip movement, Escape/focus, phone tap inside the viewport, sparkles render with pointer-events none, and links stay clickable in demo mode.
**Next**: Will reviews the Vercel preview, on iPhone Safari too (pinch and tap paths were only emulated).

## 2026-10-09 — License audit + zod
**Done**: Production dependency license audit (all permissive; sharp's libvips is LGPL but dynamically linked, caniuse-lite is CC-BY data). Adopted zod for signup / reset / forgot / Wall-post validation via `src/lib/validation.ts`. See DECISIONS for rejected candidates.
**Verified**: lint + build; e2e_admin, e2e_wall, responsive_audit all pass.
**Next**: DB-backed login/reset rate limiting (current in-memory brake is per-instance).

## 2026-10-08 (night) — Demo mode goes orange
**Done**: Demo palette rebuilt around tangerine/amber/coral/hot pink-orange/gold on dark warm brown (AA text). Animated glow-blob backdrop + grain, glowing gradient headings, nav links that slide/glow/underline, warm glass cards that tilt (alternating lean), glowing pulsing Demo button. Reduced motion keeps palette, drops motion. Fixed the white-rectangle hover bug in the sidebar (see DECISIONS).
**Verified**: lint + build; screenshots docs/mockups/demo_*.png (home, music, phone, nav hover 2nd/3rd, normal mode unchanged).
**Next**: Will reviews on the branch feature/demo-mode.

## 2026-10-09 — Poems keep their line breaks
**Why**: Will's poem (four quatrains) rendered as run-on paragraphs.
**Done**: Writing posts render with `remark-breaks` (`<Markdown lineBreaks>`): one Enter = line break, blank line = new paragraph/stanza. Lab pages keep standard Markdown. The admin formatting tips are now a clear list.
**Verified**: e2e_admin ALL PASS (new check: single newline renders a `<br>`).

## 2026-10-08 (night) — Warmer Quiet Studio + demo fixes
**Why**: Will found the bare white screen harsh ("oppressed by a big white screen") and wanted more substance and a more professional look, staying minimal.
**Done**:
- Palette: warm paper page (#f6f2ec), white cards with a hairline edge and soft lift (`--shadow`), tinted sidebar (`--nav-bg`, extended to the window edge on wide screens), warm ink and muted (AA contrast).
- Sidebar shows the current section with an orange tick (`NavLink`, aria-current).
- Home rail: padded white cards with an orange top bar. The Lab box shows the newest entry (createdAt), now Headroom.
- Demo mode: the toggle shimmer loops seamlessly (same color at both ends, 300% tile like h1). Demo neutralises the new vars.
**Verified**: e2e_admin, e2e_wall ALL PASS; responsive 0 issues; screenshots docs/mockups/warm_*.png.

## 2026-10-08 (evening) — Site email (Resend)
**Done**:
- **Resend:** installed via the Vercel Marketplace (Will accepted the terms). It sets RESEND_API_KEY and RESEND_EMAIL_DOMAIN. `src/lib/email.ts` sends through the Resend REST API. With no key (local and tests), mail is written to `storage/outbox/`.
- **Forgot / reset password:**
  - `/forgot` gives the same answer for known and unknown emails, has a honeypot, and allows 3 requests per hour per account.
  - `/reset` uses a PasswordReset row: sha256 token hash, 1 hour, single-use and claimed atomically. A reset logs the account out everywhere.
  - The login page has a "Forgot your password?" link and a "Password changed" notice.
- **Admin emails:** new Wall member and post reported/auto-hidden notices go to every ADMIN user. On/off switch in /admin/wall (SiteSetting `wall_notify`).
- `/forgot` and `/reset` are disallowed in robots.txt.

**Verified**: e2e_wall 48 (13 new: emails sent, switch, reset flow incl. bad/used/made-up links, short password, logout-everywhere, old password dead); e2e_admin 53; responsive 0 issues (incl. /forgot, /reset).
**Pitfall found**: `vercel integration add` wrote `.env.local` with ALL production secrets, which Next would load over `.env`. Deleted immediately; confirmed 0 test users reached prod.
**DNS done (Will, 2026-10-08 7pm)**: DKIM, SPF MX/TXT and DMARC added at Porkbun; Resend domain **verified**. A live test reset email from hello@willkline.net reached wskline4's Gmail **inbox** (not spam).

## 2026-10-08 (afternoon, part 2) — Repo made public
**Done**: The README is rewritten: what it does, a stack table, design notes pointing at the code, local setup, tests, and a rights note. The hero image is a real capture of the live site (`docs/mockups/readme_home.png`). Untracked and gitignored: `scripts/__pycache__`, integration-installed AI skill packs (`.agents/`, `.claude/`, `skills-lock.json`), and the regenerated `docs/mockups/responsive/`. DECISIONS.md no longer names the Porkbun account.
**Audit**: gitleaks scanned the full history (63 commits) with 0 findings. Manual grep found no phone number, DB or Blob credentials, or chat IDs. The only email in the repo (wskline4) is the public CV contact. Older commits still contain the Porkbun username, which is the same public handle as his DistroKid page.
**Done (Will said "flip it")**: repo is PUBLIC. The Lab entry links to it. PLAN.md credits are kept as-is.

## 2026-10-08 (afternoon) — "Ready to share" polish + Lab entry rewrite
**Done**:
- **Link previews (Open Graph / Twitter):** `src/app/opengraph-image.tsx` generates the site card (1200×630). Release pages use their cover art, Writing posts use their lead picture, and everything else falls back to the site card. `src/lib/seo.ts#openGraph()` exists because Next replaces the parent's openGraph instead of merging it; without it a page loses its site name and image. `metadataBase` is https://willkline.net.
- **Icons:** `icon.tsx` (32px) and `apple-icon.tsx` (180px) draw "WK" on the accent orange. Removed the default favicon.ico and the leftover Next starter SVGs.
- **Search:** `robots.ts` (disallows /admin, /login, /signup, /wall/edit) and `sitemap.ts` (sections, releases, posts, Lab, built live). `admin/layout.tsx` marks all of admin noindex.
- **404:** `not-found.tsx`, "Wrong note.", with links to every section.
- **Lighthouse (mobile, local prod build):** `--muted` changed #8a8a8a → #6b6b6b, which raises contrast from 3.45:1 to 5.3:1. Accessibility went from 95–96 to 100 on every page. The /music grid covers got `sizes`. Every page now scores perf 92–98, a11y 100, SEO 100, best practices 100, **except Home best practices = 77**: Spotify and SoundCloud embeds set third-party cookies. The fix would be "click to load" player facades, a UX call for Will.
- **Lab entry** (willkline-net) rewritten as a representative snapshot ("What it does" / "How it's built") with 16 technologies. Keep it current by editing in place; don't append.

**Verified**: e2e_admin 53, e2e_wall 36, responsive 0 issues (now includes the 404 page).

## 2026-10-08 (midday) — Writing search/sort + home page pass
**Done**:
- /writing has a search box (case-insensitive "contains" on title OR body, `?q=`) and Newest/Oldest pills (`?sort=old`, which keeps `q`). It shows a result count and Clear search, plus a friendly no-match message.
- **Home** is now two columns at ≥1080px. Left: the bulletin, with a posted date on each card; show times are now included (Eastern). Right: an auto-updating "around the site" rail (`src/components/AroundTheSite.tsx`) with upcoming shows (calendar badge), latest release, newest writing, newest media, the latest 3 Wall finds, and the first Lab project. Empty boxes hide. The rail is sticky on desktop and stacks below the bulletin on phones. The H1 is smaller since the sidebar already shows the name.
- **Release years** came from Apple's public catalog (iTunes lookup by album ID) and are written into music.json plus the DB (only where the year was null). Joyful Noise is left blank: Apple shows 2002-01-01, likely a DistroKid placeholder. Confirmed X25 (Aug 2025) is the newest release.

**Verified**: e2e_admin passes 40 (adds search title/body/no-match, sort keeps search, home rail shows the newest post). e2e_wall passes 36. The responsive audit (now including /writing?q=) shows 0 issues.
**For Will**: the seeded bulletin card "New release: BECOMING" predates X25 and Glowing. Edit it or unpin it.

## 2026-10-08 (morning) — Writing & Media simplified, account corner, readable CV (Will's memo)
**Done**:
- **Writing** is an admin-only post maker. The title is required; the body is Markdown. Posts can have one optional lead **picture OR video** (radio picker, `src/components/PictureOrVideo.tsx` + `src/lib/lead-media.ts`; pictures resized to 1600px WebP; video = any web link, embedded when allowlisted). The posting time is stamped on first publish and shown in Eastern time (`src/lib/dates.ts`). Removed `summary` (the list shows an auto excerpt) and the old "insert image into body" uploader. Dropped columns Post.summary and MediaItem.caption (prod had 0 rows).
- **Media** is admin-only: a photo upload (resized to 2000px) OR a video link, plus an optional title. Audio, press, and hosted video files were removed.
- **Account corner**: "Log in" or "Admin · Log out" (members see "@handle · Log out") at the bottom of the sidebar and inside the phone menu. The duplicate log-out on /wall was removed.
- **CV**: a date column on the left for wide screens; title → organization → meta → details; airy bullets with accent markers; music lines parsed into dates/lead/details; education details on separate lines; skills as chips. Tailwind's reset had stripped list markers, so `list-style` is restored for CV and Markdown lists.
- **Admin forms**: radio/checkbox rows were stretched by the width rule (fixed), buttons size to content, and typed text uses the body font.

**Verified**: e2e_admin passes 35 (three consecutive clean runs after fixing a Save-redirect race in the test). e2e_wall passes 36. The responsive audit shows 0 issues. Live is migrated with no advisory locks.

## 2026-10-08 (late night, cont.) — Wall: edit posts + optional images (Will's request)
**Done**: /wall/edit/[id] lets the author or admin edit link, title, note, kind and image (replace or remove). An optional image on posts goes through src/lib/images.ts (sharp: auto-rotate, fit inside 1200×1200, strip metadata, WebP q80, max 4 MB input, non-images rejected). Cards show the player if the link has one, otherwise the uploaded image linking to the source plus a "host ↗" line. Wall images display at most 420px tall, uncropped. Deleting a post or removing a member deletes their images. /uploads now uses `Cache-Control: private` so the CDN never keeps deleted or hidden files.
**Verified**: e2e_wall passes 32 checks: non-image rejected, form keeps text after an error, a 4000×3000 upload becomes 1200×900 WebP under 300KB, display height capped, source link, others can't see Edit or open the edit page, author edit plus image removal deletes the file. e2e_admin passes 26. The responsive audit shows 0 issues. **Live smoke test** with a temporary member on willkline.net: 3000×4000 JPEG became 900×1200 WebP; after delete the image returns 404; the temp user and post were removed.

## 2026-10-08 (late night) — M4: Inspiration Wall (live; sign-ups CLOSED pending Will)
**Done**:
- /signup: name, @handle, email, password. Bot traps (honeypot field plus a 3-second minimum) and a site-wide cap of 20 sign-ups/hour. Sign-ups are off unless SiteSetting `wall_signups` = "open". Login sends members to /wall and the admin to /admin.
- /wall: a masonry feed, filters (Music/Video/Art/Other), and an "Older →" cursor. Members share a link with a title and note; kind is guessed from the URL and can be overridden. Players come from embeds.ts, direct image links render as art (no referrer), and anything else becomes a link card. Members get 10 posts/day. Save/unsave with counts; logged-out Save sends you to login.
- /wall/u/[handle]: a public member page with Collection (saves) and Shared.
- Moderation: authors delete their own posts and the admin deletes anything. WallReport allows one report per person per post, and 3 distinct reporters auto-hide a post. /admin/wall has the sign-up open/close switch, posts (hidden and reported first) with hide/unhide/delete, and members with remove (cascades).
- `vercel-build` (scripts/vercel-build.sh) migrates only when VERCEL_ENV=production. prisma.config.ts uses DATABASE_URL_UNPOOLED, since the advisory lock fails on Neon's pooler.

**Incident**: the first deploy failed with P1002 (advisory lock timeout). An idle pgbouncer session from an earlier migrate run through the pooler still held the lock. I terminated it with pg_terminate_backend and pointed the CLI at the direct URL, and the redeploy succeeded. Also, hand-made migrations need **UTC** timestamps (`date -u`); local time sorted them before init.

**Verified**: e2e_wall passes 22 checks (bot traps, duplicate handle, post plus player, filters, saves and collections, permissions, one-person reports don't hide, admin hide/unhide, owner delete, closed sign-ups). e2e_admin passes 26 twice. The responsive audit shows 0 issues. Live: /wall and /signup return 200, the migration status is up to date, and no advisory locks are held.

**Open questions for Will**: open sign-ups now, or keep them invite-only/closed? No email is wired up yet, so there's no password reset or email verification for members.

## 2026-10-07 (night) — Media, Writing, Lab, friendly CV editor (all live)
**Done**:
- **Media** (/media): photo grid with a pure-CSS lightbox, video and audio players (YouTube, Vimeo, Spotify, SoundCloud, or uploaded files), and press quotes with links. Admin at /admin/media: add by upload or link, title/caption, order, visibility, delete.
- **Writing** (/writing, /writing/[slug]): Markdown posts via react-markdown (no raw HTML). A paragraph that is just a YouTube/Spotify/etc. link becomes a player. Drafts are visible only to the admin, with a banner. Admin: create a draft, edit the slug/summary/body, publish (stamps publishedAt the first time), upload an image and append it to the body, delete.
- **Lab** (/lab, /lab/[slug]): cards with a status badge (Idea / In progress / Live), tech chips, Try it / Code / Read more links. Write-up pages use Markdown. Admin: create (starts hidden) and edit all fields. First entry is willkline.net (added on prod via a one-off script).
- **CV editor**: /admin/cv is now a section-by-section form (jobs with bullets one per line, schools, music lines, "Label: list" skills, add/remove/order). The raw JSON editor moved to /admin/cv/raw. The public CV skips blank entries.
- **Seed is now FILL-ONLY**: it never overwrites or deletes. Verified by editing the bio/notes/notices and re-seeding.
- Audio files play inline (embeds.ts `audio` kind).

**Verified**: lint and build pass. e2e_admin passes 26 checks, twice: media players and press, draft privacy, publish, Markdown and embed in posts, lab hidden→visible, CV form save with no edits is lossless, adding a job shows on /cv. The responsive audit covers 20 pages × 4 viewports with 0 issues. Live pages all return 200.

**Next**: M4 Inspiration Wall (needs a Neon branch for preview deploys first). Optional later: client-direct Blob uploads for video over 4.5 MB.

## 2026-10-07 (evening) — M7: LIVE at https://willkline.net
**Done**: Vercel project willkline-site (account willkline1998, Hobby), GitHub-connected: every push to main deploys production. Neon Postgres (free, via Vercel integration; env DATABASE_URL + DATABASE_URL_UNPOOLED) — local dev now Homebrew Postgres 17 too. Vercel Blob private store `willkline-uploads` (BLOB_READ_WRITE_TOKEN) behind src/lib/storage.ts. Prisma switched to engine-less client (engineType="client" + @prisma/adapter-pg) after Vercel couldn't find the native engine. `vercel-build` = migrate deploy + next build. Production seeded. DNS at Porkbun: A @ 216.198.79.1, CNAME www → 43aa37c1dae9c2e5.vercel-dns-017.com; www 308-redirects to apex. Cert issued manually via `vercel certs issue`.
**Verified**: https://willkline.net home/cv/login 200; résumé PDF streams from Blob; e2e_admin ALL PASS locally on Postgres.
**Blocked on Will**: `npm run admin:create:prod` (creates his live admin login).
**Known limits / next**: uploads ≤4.5MB (Vercel body cap) → client-direct Blob uploads for video later; preview deployments share the prod DB → give previews a Neon branch before M4 (public sign-ups).

## 2026-10-07 (afternoon) — Responsive / mobile foundation
**Done**: Mobile-first pass. Phones get a compact sticky top bar (name + one-line tagline + Menu button) that unfolds the nav and closes after you pick a page; ≥768px keeps the sidebar. Fixed: bulletin cards overflowing (grid min-width), admin Documents/Music/Bulletin overflowing (stacked rows, fluid inputs), small tap targets (44px nav/menu/demo, 40px buttons), 11px labels → 12px, CV skills/rows wrap, PDF preview capped to 70vh, fluid title size, 16px inputs. Rules written into AGENTS.md.
**Verified**: scripts/responsive_audit.py: 15 pages × 4 viewports (320, 390, 768, 1366) = 0 issues (overflow / tap targets / tiny text) + phone menu open→navigate→close + sidebar on tablet/desktop. e2e_admin still ALL PASS. Overview: docs/mockups/phone_overview.png.
**Not covered**: real iPhone Safari quirks (only Chrome emulation). Will to sanity-check on his phone once the site is reachable.

## 2026-10-07 (midday) — M3: login + admin for everything
**Done**: Real login (src/lib/auth.ts): scrypt password hashes, DB `Session` (only token hash stored), httpOnly cookie, 30 days, brute-force brake (5 tries → 5 min). `requireAdmin()` gates every admin page AND every Server Action. Admin account via `npm run admin:create` (prompts; never stored in plaintext). `Upload` table records every stored file; /uploads serves any upload except files of hidden documents. Admin tools: **Bulletin** (create/edit/delete posts; attachments by upload or pasted link, reorder, remove, live preview; deleting a post deletes its files), **Documents**, **Bio**, **CV text** (JSON, validated so a typo can't break /cv), **Music** (liner notes, year, order, visibility).
**Verified**: lint + build; scripts/e2e_admin.py = 16/16 PASS (login gate, wrong password, redirect back, post + uploaded image + YouTube on home, file served + deleted with post, document upload/replace/delete, bio round-trip, CV validation, liner notes, logout). Screenshots: docs/mockups/admin_*.png.
**Blocked on Will**: create his admin account once at the Mac: `cd ~/Projects/willkline-site && npm run admin:create`.
**Next**: M4 Inspiration Wall (member accounts) or M7 deploy (needs: Postgres host, file storage, Vercel). CV editor could become a friendly form later.

## 2026-10-07 (late morning) — Bio, CV, configurable documents
**Done**: Bio page (SiteSetting "bio"; draft adapted + lengthened from Will's LinkedIn About, third person). CV page = the CV itself (SiteSetting "cv" JSON, same shape as ~/JobSearch/resume/*.json, **no phone number**) + a Download section listing every published `Document`. Generalized `Document` model replaces ResumeFile. Local storage driver (storage/uploads, gitignored; served by /uploads/[key] only for published docs). /admin/documents: upload with title/description, replace file (same entry), rename, reorder, hide, delete. Admin is gated to local use (dev, or `ADMIN_LOCAL=1 next start`) until M3 login; it 404s otherwise. Starter docs: one-page Résumé + 2-page CV (generated from JobSearch builder, phone stripped).
**Verified**: lint + build; scripts/e2e_documents.py passes (upload, appears on /cv, file served, replace swaps file + old one 404s, delete removes it); /admin/documents 404s without the flag.
**Next**: M3 login so Will can manage everything from anywhere; then admin for bulletin posts (with uploads), bio, and CV text. At deploy, swap the storage driver to cloud storage.

## 2026-10-07 (mid-morning) — design chosen + bulletin attachments
**Done**: Will picked **Quiet Studio**, so it's now the only theme (alternates removed, preserved in c17f2c9). Added `NoticeMedia` (IMAGE / EMBED / FILE / LINK) with faithful rendering: images, YouTube (nocookie) / Vimeo / Spotify / SoundCloud players, direct video, PDF inline preview + file card, link cards. Allowlisted iframes only (src/lib/embeds.ts). Seeded real posts (BECOMING on Spotify, COOKY on SoundCloud) + [Example] flyer/PDF/YouTube posts. Muroki reference captured.
**Verified**: lint + build; full-page screenshot shows every embed rendering (docs/mockups/studio_home_full.png).
**Next**: Bio + CV pages (needs Will's bio text; CV can render from ~/JobSearch/resume/resume_base.json minus phone number); then M3 admin (post/edit notices with uploads).

## 2026-10-07 (morning, power-outage-safe session) — M1/M2 kickoff
**Done** (committed + pushed after every step)
- docs/DESIGN.md: Will's direction (nostalgic self-hosted soloist site; sidebar nav; home = bulletin board, not a hero photo) + reference screenshots (Jeffrey Turner, Maggie Cox).
- Data: `Notice` model (home bulletin: SHOW/RELEASE/NEWS/NOTE, dates, venue, links, pinned); Album gets `kind`, `links` (JSON), `sortOrder`. `npm run db:seed` loads the real catalog + sample notices.
- `scripts/fetch_catalog.py`: pulls 800px cover art (saved to public/covers) + Spotify/Apple/Deezer links for all 12 DistroKid releases; SoundCloud oEmbed art for COOKY/Tempted. Release kind inferred from Apple URLs (X25 = EP).
- Three switchable themes (`?theme=recital|homepage|studio`, src/lib/themes.ts): Recital Program (default), Self-Hosted '07, Quiet Studio.
- Home = bulletin board from DB. /music = cover grid. /music/[slug] = per-release page with listen links.
- Mockups in docs/mockups (compare_A_B_C.png).

**Verified**: lint + build pass; all routes 200 on `next start`; screenshots reviewed.

**Open questions for Will**: theme choice (A/B/C or mix); Kurt Muroki's site URL; what goes on Bio/CV pages; should notices support images?

**Known gaps**: mobile layout not visually verified (headless Chrome can't go narrow enough); `[Example]` notices are placeholders; liner notes empty.

## 2026-10-05 (late) — M0 follow-ups
**Done**: Switched to artist-page layout (sidebar nav on desktop, top bar on mobile); added Bio section; pushed to private GitHub repo (WillKline1998/willkline-site).
**Verified**: lint + build pass.
**Next**: Install Claude Code on the Mac (Will). Domain lesson session. M1 once Will has visual references.

## 2026-10-05 — M0 Scaffold
**Done**
- Next.js 16 + React 19 + TS + Tailwind 4 app created in `~/Projects/willkline-site`.
- Routes: `/`, `/music`, `/cv`, `/media`, `/writing`, `/lab`, `/wall`, `/admin` (placeholders driven by `src/lib/sections.ts`).
- Global nav + demo-mode toggle (persists in localStorage, syncs across tabs) with starter effects: drifting gradient background, shimmering headings, wobbly cards. Honors reduced-motion.
- Prisma 6 + SQLite data model: User, Album, Track, Post, MediaItem, ResumeFile, LabProject, SiteSetting, WallPost, Save. Initial migration applied.
- Docs: PLAN.md, STATUS.md, DECISIONS.md; project rules in AGENTS.md.

**Verified**: `npm run build` and `npm run lint` pass.

**Next**: M1 — design system & real home page. Needs Will's input on visual vibe + bio.

## Cleanup Map (concept) — branch `feature/cleanup-map`, not merged
`/cleanup` (public globe + totals + recent list), `/cleanup/new` (members draw a route: follow streets / straight / freehand), `/cleanup/routes` (GeoJSON). Model `Cleanup` (migration `cleanup_map`; **must be applied to production before deploy**). Start and end of every route are cut by 150 m server-side. Tests: `scripts/test_geo.ts` (node:test), `scripts/e2e_cleanup.py`. Sample data: `scripts/seed-cleanup-demo.ts` (local DB only; `--remove` undoes).
Dependencies: maplibre-gl 6.14 (BSD-3-Clause). Free services used, no keys: OpenFreeMap tiles, OSM-Germany foot router (OSRM), Nominatim search. All three are community-run with fair-use limits; fine for a concept, plan a paid/self-hosted router and tiles if it takes off.
Not built yet: edit/delete own clean-ups, admin hide button (the `hidden` column is there), per-member pages, leaderboards, photos.
## Recipes (branch `feature/recipes`, not merged)
`/recipes` (wall: newest/oldest/random, tag picker), `/recipes/new`, `/recipes/[id]`, `/recipes/[id]/edit`. Models `Recipe` + `RecipeReport` (migration `recipes`, additive; **applied to production automatically by the production build**). Ingredients and steps are plain lines (+/− buttons, Enter adds a line, step boxes grow). Tags are free-form, lower-cased, max 6. Tag filter: choosing tags WIDENS results (any of them); a link switches to "every tag". Three reports hide a recipe (author/admin still see it); admin Hide/Unhide on the recipe page. Same account gate as the Wall (signups closed by default).
Tests: `scripts/test_recipes.ts`, `scripts/e2e_recipes.py` (use a separate local DB: `createdb willkline_recipes`, `DATABASE_URL=...` for build, server and tests).
Lab: `scripts/add-woodshed-lab.ts` adds the "Woodshed: coming soon" card (status In progress). One-off against production; re-run safe.
Ideas not built: "add this recipe's ingredients to Will's grocery list" (Hermes can read the Recipe table), per-recipe servings scaler, saved/favorite recipes, search.

## Search, reorder, photo viewer, bio photo (2026-10-24)
- Recipes: search box (names + ingredient lines, any case, `%`/`_` literal, never the description); "Mine" filter shown only to people with recipes (includes their hidden ones); Enter adds the next ingredient/step right below the current one (Shift+Enter = line break in a step); drag handles (mouse, touch, keyboard) on ingredients and steps. Tags were already stored lower-case.
- Media: photo grid shows whole pictures in columns; full-screen viewer with arrows, keyboard, swipe, wrap-around, click-to-zoom (`src/components/PhotoGallery.tsx`).
- Bio: optional photo (`/admin/bio`, SiteSetting `bio_photo` + `bio_photo_alt`) at the head of the page.
- Tests: `e2e_recipes.py` (extended), `e2e_media_bio.py` (new), `e2e_admin.py` (bio save selector narrowed).

## Songbook (2026-10-24)
`/songbook` (public: folder tiles, breadcrumbs, search by title/artist, page-length filter 1 / 2 / 3+), `/songbook/[slug]` (embedded PDF + Open + Download), `/admin/songbook` (admin only: make/rename/move/delete nested folders, bulk-upload PDFs one at a time, edit title/artist/notes/folder/visible, replace PDF, delete). Models `SongFolder` + `Song` (migration `songbook`, additive, applied by the production build). Page counts are read from each PDF with pdf-lib (MIT). Unpublished songs' files 404 at `/uploads/<key>`. Deleting a folder moves its songs and sub-folders up one level. Limit 4 MB per PDF (Vercel's 4.5 MB request cap).
Tests: `scripts/test_songbook.ts`, `scripts/e2e_songbook.py`.
Not built: lead-sheet generator (research note in the Brain vault), PDF first-page thumbnails, ordering songs inside a folder by hand.
