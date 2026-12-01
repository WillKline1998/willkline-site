# Decisions

Short record of choices and why, so future sessions (and future Will) don't relitigate them.

- **2026-10-05 · Next.js full-stack over Angular + .NET.** Will already uses Angular/.NET daily; a different modern stack shows range for the portfolio, and one TypeScript codebase is simpler to host. Revisit if he wants a .NET API in the Lab as a deliberate "range" showcase.
- **2026-10-05 · SQLite locally, Postgres in prod.** No accounts needed to start. Schema avoids Postgres-only features (string roles instead of enums) to keep the switch trivial.
- **2026-10-05 · Demo mode is CSS-scoped via `<html data-mode="demo">`.** Effects never leak into normal mode; new effects don't require touching page components.
- **2026-10-05 · Normal mode = artist-page layout.** Sidebar nav (desktop) / top bar (mobile), simple content column. Will's stated preference.
- **2026-10-05 · Code lives on GitHub under WillKline1998** (private repo `willkline-site`).
- **2026-10-05 · Content comes from the database, not hardcoded files.** Required for the admin-editing pillar.
- **2026-10-07 · Domain: willkline.net** registered at Porkbun. Auto-renew, transfer lock and WHOIS privacy on. DNS points at Vercel (apex A record; www redirects to the apex). At M7: add DNS records at Porkbun pointing to the host (e.g., Vercel).
- **2026-10-07 · Note: earlier attempt exists.** Private repos `WillKline1998/personal-site` (C# backend + Angular frontend, Mar 2026) and `WillKline1998/frontend` (Angular, Mar 2026). Found after choosing Next.js; asked Will whether to reuse anything or keep the fresh start.
- **2026-10-07 · Plan to make this repo public** once it's presentable (portfolio piece; his public GitHub is otherwise empty).


## 2026-10-09 — Dependency licenses audited; zod adopted for Server Action validation
**Audit** (`license-checker-rseidelsohn --production`, 214 packages): 178 MIT, 21 Apache-2.0, 8 ISC, 2 BSD-3, 2 BSD-2, 1 0BSD. Three flags, none blocking commercial use: `@img/sharp-libvips-*` (LGPL-3.0-or-later; sharp's prebuilt libvips, dynamically loaded and unmodified, so no obligation on our code; sharp itself is Apache-2.0), `caniuse-lite` (CC-BY-4.0 browser-support data, build-time only), and our own package (UNLICENSED, private). No GPL/AGPL/SSPL/BSL/non-commercial packages.

**Adopted: zod 4** (MIT, ~44k stars, colinhacks/zod, pushed this week). Replaces the hand-rolled `String(form.get(..))` + regex checks in the signup, reset, forgot and Wall-post actions with declarative schemas (`src/lib/validation.ts` holds shared email/password fields). Email checking is now a real RFC-aware validator instead of `/^[^\s@]+@[^\s@]+\.[^\s@]+$/`, and URL checking replaces try/`new URL` control flow. User-facing messages are unchanged. Admin-only actions keep the small helpers in `forms.ts` (trusted single user; a schema there is churn).

**Considered but rejected**
- DOMPurify / sanitize-html (Apache-2.0 / MIT): react-markdown already doesn't render raw HTML; nothing to sanitise.
- date-fns (MIT): `Intl` covers the few date formats in `src/lib/dates.ts`.
- rate-limiter-flexible (ISC, ~3.6k) / @upstash/ratelimit (MIT, ~2k): the login brake is in-memory and weak on serverless, but a proper fix needs shared storage (Redis/Upstash account or a DB table). Better done as a small Prisma-backed counter than as a new service; noted as future work.
- Auth.js / Lucia: see 2026-10-07 entry; unchanged.
- react-hook-form, Resend SDK, next-safe-action: the raw `fetch` email client and `useActionState` forms are smaller than the dependencies would be.

## 2026-10-08 — Demo backdrop is a fixed, transform-animated layer
The old demo animated `background-position` on the body (propagated to the canvas), forcing full-viewport repaints each frame with a transparent sticky sidebar over it; hovering nav links re-rasterised tiles and flashed an unpainted (white) rectangle between sidebar and page. Now `<html>` has an opaque dark base and the gradient is a `position: fixed` pseudo-element moved with `transform` (compositor only). Could not reproduce the flash in headless Chrome, so the fix is by diagnosis plus removal of the repaint path.

## 2026-10-07 — Hand-rolled auth instead of a library
scrypt (node:crypto) + database sessions, ~70 lines in src/lib/auth.ts. Auth.js/Lucia would add a dependency and config for a site with one admin; this is small enough to read in one sitting (and is itself portfolio material). Revisit if social login is wanted for Wall members (M4).

## 2026-10-07 — Uploads go through one storage module
src/lib/storage.ts (save/read/delete + Upload table). Local disk for now (storage/, gitignored). At deploy, swap the driver for cloud storage (Vercel Blob/S3) without touching pages.

## 2026-10-07 — CV text stored as JSON
Same shape as ~/JobSearch/resume/*.json so résumé builds and the site share one source. v1 editor is raw JSON with validation; a section-by-section form can come later.

## 2026-10-24: drag-to-reorder uses dnd-kit
`@dnd-kit/core` 6.3, `@dnd-kit/sortable` 10.0, `@dnd-kit/utilities` 3.2: MIT, github.com/clauderic/dnd-kit (17.7k stars). Chosen over hand-rolled pointer code because it handles touch, keyboard (space + arrows) and screen-reader announcements. The vertical-only modifier is a 1-line local function, so `@dnd-kit/modifiers` is not installed. Photo viewer (zoom, swipe, wrap-around) and the search are hand-written; no dependency.

## 2026-10-24: Songbook uses pdf-lib to count pages
`pdf-lib` 1.17.1, MIT, github.com/Hopding/pdf-lib (8.7k stars; not actively released since 2021 but stable and dependency-light). Used only server-side to read a PDF's page count at upload. Folder tree, search and filters are plain code.

## 2026-11-07 — Tech logos: Simple Icons (CC0-1.0)
Lab tech-card logos are single-colour SVGs from Simple Icons (github.com/simple-icons/simple-icons, 20k+ stars, CC0-1.0), copied into public/tech/. They are not an npm dependency. The marks remain their owners' trademarks and are used only to identify each technology. No new runtime dependencies.

## 2026-11-07 — Demo DVD-bounce layer: hand-rolled, no dependency
Research: tsParticles (github.com/tsparticles/tsparticles, ~9k stars, MIT) and particles.js (github.com/VincentGarreau/particles.js, ~30k stars, MIT) both use the same approach: a per-frame rAF loop, position += velocity·dt, and the velocity sign flipped at the canvas edges ("bounce" out mode), with capped particle counts. Small DVD-logo repos (e.g. alessiomaddaluno/bouncing-dvd-logo, Apache-2.0; bemxio/dvd-screensaver, MIT) do the same thing with the corner-reflect rule. We reuse the pattern in about 80 lines (DOM spans moved by transform, no canvas) rather than add a ~100 kB library. The homepage picture reuses the SiteSetting + Upload photo-slot pattern from the bio photo, so no migration was needed.

## 2026-11-21 — Lab status is a list, not a second column
A project can be both "In progress" and "Live". `LabProject.status` was already a free String, so it now holds a comma-separated list ("BUILDING,LIVE"), parsed like `tech`. No migration, no second field (`alsoLive` would special-case one pair). Admin edits it with checkboxes; values are filtered to IDEA/BUILDING/LIVE and kept in that order. Old single values parse unchanged.

## 2026-11-12 — Ding Dong: Tone.js from CDN, cron writes Postgres
Tone.js 15.1.22 (github.com/Tonejs/Tone.js, ~14k stars, MIT) is loaded from jsDelivr with next/script (lazyOnload), the same build the Phase 0 spike was verified with. It is not an npm dependency. The site only reads `DingDongDay`; the morning cron on Will's Mac generates a day and upserts it straight into Neon. Visitors cost one small DB read and no AI calls. Stored pattern JSON is untrusted and validated on every read.

## 2026-11-13 — DingDong gifts: allow-listed words, desire counted in code
Spec: Brain `Projects/Ding-Dong-research-and-plan.md` §6. v0 accepts only words from a fixed vocabulary (src/lib/dingdong-vocabulary.json), re-checked on the server, in the pull script and in the engine. There's no free text, so the daily prompt never sees anything a visitor typed. The "wanting" follows the Generative Agents reflection pattern (github.com/joonspk-research/generative_agents, Apache-2.0, ~22k★; AI Town, MIT, ~10.8k★ reuses it): the model scores importance, and code sums, decays and thresholds. The model can't decide to want something; it only words the ask. The notice scores live in the spike's state.json, not the DB (the DB holds only gifts, wants and their statuses). The rate limit uses a daily-rotating salted IP hash, so no raw IPs are kept. No new dependencies.


## 2026-11-15 — Songbook: controlled song editor, flatten script, colliding artist circles
The song editor is a client component with controlled inputs, and `updateSong` returns the saved row instead of revalidating /admin/songbook. React resets an uncontrolled form after its action runs, which silently snapped the folder picker back to the old folder (the owner's "did my move save?" bug). Removing "Will Standards" is a one-off script, not a Prisma migration, because it changes data, not schema. It re-parents only the direct children, so Hymns comes along inside Covers untouched. It asserts song count and per-song folder paths inside the transaction and rolls back on any difference. The artist circles extend the hand-rolled DemoBounce loop with an equal-restitution elastic disc collision (impulse along the centre line, mass ∝ r², positional overlap split by mass), the textbook 2-D elastic collision. O(n²) pairs are fine with ≤20 circles. No new dependencies.

## 2026-11-21 — Coming-soon releases are a flag on Album, the placeholder cover is code-side
`Album.comingSoon` (boolean column) rather than overloading `published`/`year` or a magic `links` key: the same row becomes the real release by setting `coverUrl` + `links` and unticking the flag, with no restructuring. The "no cover yet" art is one generic file used whenever `coverUrl` is null, not stored in the row, so a real cover simply replaces it and the placeholder never becomes a link-preview image. Tech chips: tools used only to BUILD a project (Claude, Claude Code, Hermes) aren't listed; only genuinely user-facing uses are (Will's standing rule).

## 2026-11-21 — Themes are data-theme CSS layers over the Original Design foundation
- `data-theme` on `<html>` (pop-art | demo | original), set server-side from the admin default and overridden pre-paint by the visitor's localStorage choice. Pattern after next-themes (MIT, ~6k★): inline head script + suppressHydrationWarning on `<html>`; no dependency added (we need ~30 lines, and the cycler/default precedence is ours).
- The brief suggested "pop art = base, Original Design = old tokens as a scoped block". Rejected: the redesign changed ~250 rules (borders, bands, uppercase titles, nav), not just tokens, so an Original Design block would be a huge undo-sheet that drifts. Instead the unscoped CSS stays the first look (as in the `pre-bauhaus-redesign` tag) and each other theme is one scoped layer. Theme #4 = one registry entry + one `html[data-theme="x"]` block.
- Demo mode layers on the Original Design foundation, never on pop art — it was designed against that base and the pop art block was already excluded under demo. Stacking it on pop art would need a demo-on-pop-art variant; not worth it now.
- Admin default lives in SiteSetting `default_theme` (wall_signups precedent). Precedence today: visitor's own choice > admin default. Per-user startup themes for logged-in users slot in between later.


## 2026-11-21 — The theme button is pinned (fixed), not part of the sidebar
Will wants to click-cycle themes without moving the mouse. A sidebar button moves with sidebar content, scroll and theme metrics, so it is a single `position: fixed` element with a fixed box, rendered by the root layout. Desktop spot: sidebar foot (computed from the centred shell + `scrollbar-gutter: stable`); phone spot: bottom-left (thumb zone; the top bar has no room at 320px). Themes may restyle it but never resize or move it. e2e_theme asserts the identical rect.

## 2026-11-21 — Bio: only the photo is sticky
Heading joins the text column and scrolls with it; the sticky `.bio-band` was removed (the band now scrolls with the heading, like every other page). `--bio-photo-top` is both the natural offset and the sticky top so the photo never drifts.
## 2026-11-29 — Renamed Lab entries move their slug (with a redirect)
The polymetric sequencer became karlheinz, so its Lab row moved to slug `karlheinz` (same row, same sort order) and `next.config.ts` 308-redirects the old `/lab/polymetric-sequencer` URL. Lab "coming soon" stays copy + BUILDING status (no comingSoon column, unlike Album); a teaser card is the short "Not much to see yet … More here when it's ready to play with." shape, and the full write-up replaces it when the project is close to release. No new dependencies.
- **2026-11-29 · Lab entries never include price, store links or commerce framing.** Standing principle (Will): the Lab is an educational, philosophical showcase of what he's learned and built, not of his business activities. No prices, no itch.io/Gumroad/store URLs, no "buy"/"for sale" wording, before OR after a release. Product pages are the place for commerce. A LabProject `url` is only ever a live demo or a free project page. Baked into the header comments of the re-runnable `scripts/add-*-lab.ts` scripts.
- **2026-11-30 · Lab rule refined: a shipped product may show its price + a link to the listing, never a checkout.** Will: "I think I'm okay with linking to the actual product on a lab entry... I just don't want to get into like economic decision-making on there... We can definitely say it's five bucks at this link here no problem with that." So a Lab section may end with one plain line ("**$5. [Get CRANK on itch.io](…)**"). Still banned on the Lab: embedded buy widgets/checkout iframes, sales pitch, pricing tiers/bundles. The itch.io embed widget (official snippet `<iframe height="167" width="552" frameborder="0" src="https://itch.io/embed/<project id>"><a href="<listing>">NAME by willkline</a></iframe>`; ids CRANK 5488557, REFLECTOR 5488897; options `?dark=true` or `bg_color/fg_color/link_color/border_color` hex + `border_width`, `linkback=true`) belongs on a dedicated commerce page: one is built and parked on branch `shop-itch-widget` (`/black-box-suite`), not deployed until Will says so. Supersedes the 2026-11-29 entry's "no prices / no store URLs" clause.

## 2026-11-29 — THE BLACK BOX SUITE is the Lab entry; its products are sections, not pages
Will: "make the lab entry about Black Box instead of CRANK, having CRANK be an element of it rather than a page in and of itself." The CRANK teaser row moved to slug `black-box-suite` (same row and sort order; `scripts/add-crank-lab.ts` → `scripts/add-black-box-suite-lab.ts`) and `next.config.ts` 308-redirects `/lab/crank`. Slug drops "the" for a clean URL; the title keeps the full caps name. The page introduces the suite (Will's tagline + mission verbatim, where the idea comes from, the ground rules CRANK established), then "No. 1: CRANK" as a teaser-length section. Future products get their own section in the same entry; a product's full write-up waits until it ships (karlheinz precedent). Chips stay what CRANK is made of: RNBO, JUCE, Max/MSP.

## 2026-11-29 — Lab images: `imageUrl` + `imageAlt` on LabProject, files in public/lab
LabProject had no image field and no Lab entry had an image. Added `imageUrl String?` (same name as Recipe/WallPost) and `imageAlt String @default("")` (migration 20261129213620_lab_image). Storage follows the Album precedent (`coverUrl` → static files in public/covers), not uploads: these are curated, rarely-changing project images, so they're static files in `public/lab/`, referenced by path and versioned with the code. The image is the card thumbnail (16:9, `object-fit: cover`, files are made 16:9 so nothing is cropped) and the detail page's hero, and becomes the page's link-preview image. Extra images go inline in the Markdown body (the renderer already turns `![caption](src)` into a figure). Admin can edit the path and description on /admin/lab/[id]. `scripts/make-lab-images.py` rebuilds every file from its real source (Pillow via uv, headless Chrome); `scripts/set-lab-images.ts` sets the image on entries without their own add-script. Only real material: no placeholders. Woodshed has no image on purpose (private repo, unannounced teaser). No new dependencies.

## 2026-11-29 — Pop art: a page's colour band grows by whatever sits above its title
The band is a fixed-height `.site-main` background (6.5rem phone / 8.25rem ≥768), sized for pages that open with their title. Lab detail pages put "← Lab" and the status chips above the title, so their title straddled the black rule at every width (only reported at ≤1024px because the header audit stopped checking the band at 1080px, and it never visited /lab/[slug]). Fix: the back link + chips are one `.lab-meta` row (side by side in pop art), and `.site-main:has(.lab-detail)` adds that row's height (`--lab-meta-h`, 2.25rem) to `--band`. The poster circle's centre is now `--circle-y` = `--band` − 2.65rem (= the old 5.6rem on standard pages), so it keeps hanging off the rule on taller bands. Rejected: moving the meta row below the title (changes the reading order in every theme) and shrinking the title further (Lab titles already fit-to-width; the problem was vertical). Any future page with something above its title follows the same pattern. `header_audit.py` now measures `--band` as a length (it can be a `calc()`), checks the band at every width, and crawls every `/lab/<slug>` from /lab.

