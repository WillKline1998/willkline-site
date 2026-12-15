// One-off: adds (or refreshes) THE BLACK BOX SUITE card in the Lab. Safe to re-run; edit the text here and
// re-run to update the entry (the Lab card is a snapshot, not a changelog).
// The suite is the entry. Since Dec 13 each of its six plug-ins has its own page, /lab/black-box-suite/<plug-in>, with
// the same structure (name, hero, what it does, states, under the hood, price line); those pages are code, in
// src/lib/black-box-suite.ts + src/app/lab/[slug]/[plugin]/page.tsx, with pictures from scripts/make-bbs-images.py.
// This body stays short (Will: "add one layer of depth"): the idea, the {{plugins}} line where the six cards render,
// the bundle line, where it comes from, the ground rules and the AI sentence (verbatim from the itch.io kit).
// A {{film}} line (Dec 15, BI-013) is where the suite's v3 film renders (src/components/FilmPlayer.tsx), just before the
// AI sentence, which stays the last word.
// History: the entry began as the standalone CRANK teaser (slug `crank`, scripts/add-crank-lab.ts); the first run moved
// that row to this slug, and next.config.ts 308-redirects /lab/crank (now to CRANK's own page).
// Name: always THE BLACK BOX SUITE in caps; tagline and mission are Will's words, verbatim (tagline since Dec 13: "Make music with the part you can't plan."; brand guide:
// ~/Projects/black-box-suite-brand/docs/BRAND-GUIDE.md). The hero is the horizontal on-dark lockup in public/lab/
// (scripts/make-lab-images.py). No `url`: the suite has more than one product. Tech chips follow the Lab rule: what
// it's made of, not what built it.
// STANDING PRINCIPLE (Will, refined Nov 30; bundle line added at his request Dec 13): the Lab is an educational
// showcase, not a storefront. A shipped product MAY get one plain text line with its price and a link to its listing
// ("$5.00 – get CRANK on itch.io"), and this page may carry the same kind of plain line for the all-six bundle. NO
// embedded checkout/buy widget (itch.io iframe), no buy buttons, no sales pitch, no pricing tiers or comparisons on the
// Lab. A dedicated commerce page (parked on branch shop-itch-widget: /black-box-suite) is the place for those.
import "dotenv/config";
import { db } from "../src/lib/db";

const entry = {
  title: "THE BLACK BOX SUITE",
  status: "BUILDING,LIVE",
  description: "Non-deterministic music software. Six audio plug-ins, each with one part you can't master: the black box.",
  body: `## Make music with the part you can't plan.

THE BLACK BOX SUITE is non-deterministic music software. Every product includes an unmasterable element: the black box. The goal is to inspire play, action, reaction, and chance.

Each plug-in does an honest job first, like a distortion pedal or a delay. The black box sits on top of that job and moves some of the knobs around where you set them, so the sound keeps shifting in ways you can't plan. A small die above each knob decides whether the box may touch it, SPEED sets how fast it moves, and MIX blends the result with your dry sound. Back the black box off and nothing moves.

## The six

{{plugins}}

All six, $20 – [get the suite on itch.io](https://itch.io/s/234796/the-black-box-suite-all-six)

## Where it comes from

It started with a MicroKorg patch so touchy that the same key never sounded the same way twice. I couldn't master it, so I kept playing it.

Most music software rewards mastery. Learn what every parameter does and you can get exactly the sound you planned. That's useful, and it can also calcify: once you know what every knob does, you mostly do what you already know. A black box takes a little of that knowledge away on purpose, so you listen and react instead of plan.

I first tried the idea in [karlheinz](/lab/karlheinz)'s visualizer, where you slash a line through a creature without knowing which knob it will turn. karlheinz isn't part of the suite, but it's where the suite comes from.

## Ground rules

- **The job is honest.** Leave the black box alone and each tool is a plain, useful tool.
- **The black box is bounded.** It can surprise you, but it can't break the patch: no dead ends, no sudden silence.
- **You can always get home.** Back the black box off and everything returns to where *you* had it.
- **A surprise you love can be kept.** The randomness is seeded, so a moment can be captured and recalled exactly.

## Where it's going

The suite is released: all six plug-ins are out and working. The In progress chip stays because it isn't done growing. These are the directions I'm exploring. Some may change, and none of them has a date.

- **Black Box Modular.** The black box leaves the computer and moves into a modular synth rack.
- **In a web page.** Browser versions you can play with without installing anything.
- **Inside Ableton Live.** Max for Live editions of the plug-ins.
- **Windows.** The suite is Mac-only for now.
- **New members.** Six is where the suite starts, not where it has to stop.

{{film}}

*I designed these plug-ins myself and used AI assistance to write their code and this text, but the sound design, testing and final decisions are mine, and the plug-ins contain no AI-generated audio or samples and run no AI models.*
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
