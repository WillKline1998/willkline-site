// One-off: adds (or refreshes) THE BLACK BOX SUITE card in the Lab. Safe to re-run; edit the text here and
// re-run to update the entry (the Lab card is a snapshot, not a changelog).
// The suite is the entry; its products are sections inside it, not pages of their own (Will, Nov 29). This entry
// began as the standalone CRANK teaser (slug `crank`, scripts/add-crank-lab.ts); the first run moves that row to
// the new slug, and next.config.ts 308-redirects /lab/crank. CRANK's section stays teaser-length until it ships;
// a product gets its full write-up only once it's out (the karlheinz precedent).
// Name: always THE BLACK BOX SUITE in caps; tagline and mission are Will's words, verbatim (brand guide:
// ~/Projects/black-box-suite-brand/docs/BRAND-GUIDE.md). Images are static files in public/lab/: the hero is the
// horizontal on-dark lockup from the brand package's wordmark/png on slate-900 (re-make it if the mark changes).
// No live link: nothing is released yet. Tech chips follow the Lab rule: what CRANK is made of, not what built it.
// STANDING PRINCIPLE (Will): Lab entries never include price/store links/commerce framing — lab = educational
// showcase only, product pages are the place for that. No prices, no itch.io/Gumroad/store URLs, no "buy"/"for sale";
// `url` is only ever a live demo or free project page. This holds after release too, not just while unreleased.
import "dotenv/config";
import { db } from "../src/lib/db";

const entry = {
  title: "THE BLACK BOX SUITE",
  status: "BUILDING",
  description:
    "Non-deterministic music software. Every tool in it has one part you can't master: the black box. CRANK is the first.",
  body: `## Rethink how you play with sound, not recreate how you play with sound.

THE BLACK BOX SUITE is non-deterministic music software. Every product includes an unmasterable element: the black box. The goal is to inspire play, action, reaction, and chance.

Each tool does an honest, stated job, like a distortion pedal or a looper. The black box sits on top of that job: a control that changes real parameters you can't see and can't fully predict.

## Where it comes from

It started with a MicroKorg patch so touchy that the same key never sounded the same way twice. I couldn't master it, so I kept playing it.

Most music software rewards mastery. Learn what every parameter does and you can get exactly the sound you planned. That's useful, and it can also calcify: once you know what every knob does, you mostly do what you already know. A black box takes a little of that knowledge away on purpose, so you listen and react instead of plan.

I first tried the idea in [karlheinz](/lab/karlheinz)'s visualizer, where you slash a line through a creature without knowing which knob it will turn. karlheinz isn't part of the suite, but it's where the suite comes from.

## Ground rules, so far

These came out of building CRANK, and they're the plan for what follows.

- **The job is honest.** Leave the black box alone and each tool is a plain, useful tool.
- **The black box is bounded.** It can surprise you, but it can't break the patch: no dead ends, no sudden silence.
- **You can always get home.** Back the black box off and everything returns to where *you* had it.
- **A surprise you love can be kept.** The randomness is seeded, so a moment can be captured and recalled exactly.

## No. 1: CRANK

![CRANK at 11.](/lab/crank-suite-at-11.webp)

A degradation plugin: distortion, bit crushing, ring modulation and tape-style wow and flutter, with one big knob that goes to 11. Turn the crank and the sound tears itself apart. Half of what it pulls on is fixed, so it always gets louder and dirtier. The other half is redrawn every time you move it, so it never comes apart quite the same way twice.

More here when it's ready to play with.
`,
  tech: "RNBO, JUCE, Max/MSP",
  url: null,
  imageUrl: "/lab/black-box-suite.png",
  imageAlt: "THE BLACK BOX SUITE logo: a white triangle inside a black box, beside the name.",
};

async function main() {
  const slug = "black-box-suite";
  const oldSlug = "crank";
  const existing =
    (await db.labProject.findUnique({ where: { slug } })) ?? (await db.labProject.findUnique({ where: { slug: oldSlug } }));
  if (existing) {
    await db.labProject.update({ where: { id: existing.id }, data: { slug, ...entry } });
    return console.log(existing.slug === slug ? "Updated THE BLACK BOX SUITE in the Lab." : "Moved CRANK to THE BLACK BOX SUITE in the Lab.");
  }
  const last = await db.labProject.findFirst({ orderBy: { sortOrder: "desc" }, select: { sortOrder: true } });
  await db.labProject.create({ data: { slug, ...entry, sortOrder: (last?.sortOrder ?? 0) + 1 } });
  console.log("Added THE BLACK BOX SUITE to the Lab.");
}
main().finally(() => db.$disconnect());
