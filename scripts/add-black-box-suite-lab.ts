// One-off: adds (or refreshes) THE BLACK BOX SUITE card in the Lab. Safe to re-run; edit the text here and
// re-run to update the entry (the Lab card is a snapshot, not a changelog).
// The suite is the entry; its products are sections inside it, not pages of their own (Will, Nov 29). This entry
// began as the standalone CRANK teaser (slug `crank`, scripts/add-crank-lab.ts); the first run moves that row to
// the new slug, and next.config.ts 308-redirects /lab/crank. Both shipped products (CRANK No. 1, REFLECTOR No. 2,
// released Nov 30 on itch.io) have full sections; their text follows the live itch.io listings and their inline
// images are the listings' own screenshots (public/lab/crank-*.webp, reflector-*.webp) plus the Lab's CRANK-at-11 shot.
// Name: always THE BLACK BOX SUITE in caps; tagline and mission are Will's words, verbatim (brand guide:
// ~/Projects/black-box-suite-brand/docs/BRAND-GUIDE.md). Images are static files in public/lab/: the hero is the
// horizontal on-dark lockup from the brand package's wordmark/png on slate-900 (re-make it if the mark changes).
// No `url`: the suite has more than one product. Tech chips follow the Lab rule: what it's made of, not what built it.
// STANDING PRINCIPLE (Will, refined Nov 30): the Lab is an educational showcase, not a storefront. A shipped product
// MAY get one plain text line with its price and a link to its listing ("$5. Get it on itch.io"). NO embedded
// checkout/buy widget (itch.io iframe), no sales pitch, no pricing tiers, bundles or "economic decision-making" on
// the Lab. A dedicated commerce page (parked on branch shop-itch-widget: /black-box-suite) is the place for those.
import "dotenv/config";
import { db } from "../src/lib/db";

const entry = {
  title: "THE BLACK BOX SUITE",
  status: "BUILDING,LIVE",
  description:
    "Non-deterministic music software. Every tool in it has one part you can't master: the black box. CRANK and REFLECTOR are the first two.",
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

![CRANK at 11: the strain gauge and the scope crack and tear.](/lab/crank-suite-at-11.webp)

CRANK is a degradation pedal built around a single idea: one knob, 0 to 11, that you can't fully predict.

Turning the crank always does two things for certain: volume and drive climb, every time, no exceptions. That's the deterministic backbone: no matter how far you push it, CRANK can never randomize itself into silence.

But alongside that certainty, three more modules (bitcrush, ring modulation, and wow/flutter) get recruited at random as you turn. Crank to 7 twice in a row and you'll get two different textures: same destination, different path. Crank down and the recruited modules release cleanly, no clicks, no surprises on the way back to zero.

Found a sound you love? Hit CAPTURE. It saves the exact state (not just the knob position, but which turn produced it), so recalling it gives you back the identical sound every time, not just something close.

![CRANK at 2.5.](/lab/crank-at-2-5.webp)

What's inside:

- Distortion/clipping, bitcrush, ring modulator, and wow/flutter: four degradation modules. Drive always climbs as you crank; the other three are recruited at random
- A single big crank knob as the primary control, flanked by the individual module parameters for anyone who wants to go deeper
- A built-in preset library (CAPTURE / recall)
- A safety limiter: CRANK wants to surprise you, not blow out your speakers
- Full-screen strain gauge and output scope that crack and tear as you push past 8

VST3 + Audio Unit, macOS 11+, Apple Silicon and Intel.

**$5. [Get CRANK on itch.io](https://willkline.itch.io/crank)**

## No. 2: REFLECTOR

![REFLECTOR inside the Stone Room.](/lab/reflector-stone-room.webp)

REFLECTOR puts a listener and a sound source inside a real 3D shape, and lets you hear genuine physics-based reflections bounce between them. It's not a conventional reverb algorithm but real geometry: pick a shape, place two points inside it, and REFLECTOR calculates how sound actually bounces off every wall between them.

Choose from 14 hand-picked crystals up front (stone rooms, crystal caves, cathedrals, a jagged "thorn" star), or dig into the full catalog of 132 real polyhedra (every Platonic solid, every Archimedean solid, prisms, antiprisms, and all 92 Johnson solids) if you want to go deep.

![REFLECTOR inside The Thorn, a jagged star.](/lab/reflector-thorn.webp)

Drag YOU and the SOUND anywhere inside the shape (a corner, dead center, right up against a wall) and the reflection pattern changes completely. Add a second or third ear to hear the space from more than one position at once. Hit SHAKE for an instant surprise. Resize the whole crystal from a hand-sized trinket to a giant cavern.

Found a space you love? Hit CAPTURE to save it to your library, exactly like CRANK.

![REFLECTOR inside the Cathedral.](/lab/reflector-cathedral.webp)

What's inside:

- 14 curated shapes up front, 132 real polyhedra total (every Platonic and Archimedean solid, prisms, antiprisms, all 92 Johnson solids)
- Drag-to-position listener and source, anywhere inside the shape, with up to 3 ears
- SHAKE for instant random placement; adjustable size from hand-sized to room-sized to vast
- Four wall materials (stone, wood, velvet, foam) with real frequency-dependent reflection
- A small rotating 3D reference view so you always know what shape you're actually standing inside
- A built-in preset library (CAPTURE / recall)
- A built-in limiter for safety

VST3 + Audio Unit, macOS 11+, Apple Silicon and Intel.

**$5. [Get REFLECTOR on itch.io](https://willkline.itch.io/reflector)**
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
