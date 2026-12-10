// One-off: adds (or refreshes) the karlheinz card in the Lab. Safe to re-run; edit the text here and re-run to
// update the entry as the project grows (the Lab card is a snapshot, not a changelog).
// karlheinz is always lowercase (after Karlheinz Stockhausen). This entry began as the "polymetric sequencer"
// teaser (slug polymetric-sequencer); the first run moves that row to the new slug, and next.config.ts redirects
// the old URL. Released and live on itch.io Nov 30 (own distinct graphite/bone/brass branding, not Black Box
// Suite); karlheinz is NOT part of the suite, it's where the suite's unmasterable-element idea came from (see the
// suite's own Lab entry). `url` stays null per the standing rule below — the itch.io link is the inline text line.
// Tech chips follow the Lab rule: the tools karlheinz is made of, not the tools used to build it.
// Images are static files in public/lab/ (hero = imageUrl; the others sit inline in the body).
// STANDING PRINCIPLE (Will, refined Nov 30): the Lab is an educational showcase, not a storefront. A shipped product
// MAY get one plain text line with its price and a link to its listing ("$5. Get it on itch.io"). NO embedded
// checkout/buy widget, no sales pitch, no pricing tiers/bundles or "economic decision-making" on the Lab; a dedicated
// commerce page is the place for those. `url` stays a live demo or free project page.
import "dotenv/config";
import { db } from "../src/lib/db";

const entry = {
  title: "karlheinz",
  status: "LIVE",
  description:
    "A polymetric sampler and drum machine for Ableton Live, where every track loops on its own clock. Named after Karlheinz Stockhausen. Released on itch.io.",
  body: `## What it is

karlheinz is a Max for Live instrument for writing music in more than one time at once. Every track loops on its own clock. One track can run a 3-beat pattern against another's 2, or two recordings can loop at 15 and 16 seconds and slowly slide through each other, the way Steve Reich's tape pieces do.

The point is to make that music easy to write. No more building odd-length clips in a 4/4 session and copy-pasting them until they line up. You set each loop's length and press play.

It's named after Karlheinz Stockhausen, whose tape-loop work and idea of sound as a body moving in space sit under the whole thing. It started life here as a plain "polymetric sequencer" and grew, version by version, into a full sampler and drum machine.

## Two kinds of time

Every track runs in one of two modes:

- **Metric:** the loop is measured in beats and locked to Live's tempo. 3 against 2, 7 against 4, 11 against 7. Change the tempo and they all follow.
- **Free:** the loop is measured in milliseconds and ignores the tempo. This is the drift mode, where two loops can take hours to meet again, or practically never.

Pressing stop rewinds every track to the top, so the next play starts all the loops together.

## When it all lines up

![The SYNC strip: one ring per loop, and when all five line up again (every 38 min 30 s).](/lab/karlheinz-sync.webp)

A strip across the top shows each loop as a ring that fills as it plays and flashes when it starts over. Next to it, karlheinz does the math for you: when every track will line up again ("every 10.5 s", "every 11 h 19 min", or "practically never"), with a countdown while it plays.

It also finds the near miss: the first moment every loop restarts within 10 ms of the others. That's what you actually hear in phase music, long before the exact line-up. A second readout does the same for only the tracks you can hear, so muting or soloing a group shows you when that group meets up.

## Tracks

- **Audio tracks** loop a recording, or any part of one.
- **Drum-machine tracks** have a time signature (3/4, 5/4, 7/8, whatever you like), a grid, and up to eight lanes. Each lane is one sample, from a drum hit to a pitched tone, and each step in it is a hit or a rest, grouped by beat so odd meters stay readable. A new drum track starts with a kick, snare and hat so the first click makes sound.

Every track gets the same row of macros: **ON**, **SOLO**, **VOL**, **PAN**, **ECHO**, **VERB** and **SPEED**. Speed is varispeed, from a quarter speed up to 16 times faster. One click sets ¼, ½, 1, 2 or 4×, and dragging gets you anything in between. On an audio track it works like a tape machine, so faster also means higher.

## Cutting up sounds

Every sample opens in the same editor: a zoomable waveform where you drag out the part you want, trim the edges and move the region around. Edges snap to the nearest zero crossing, so cuts don't click. You can loop the region on its own to audition it before it goes back into the music. Drum lanes use the same editor, so chopping a sample happens right where it's used.

## Effects

Each track has its own effects rack: a 3-band EQ, drive, bitcrush, flanger, phaser, a dub delay that darkens as it repeats, a grain shimmer and a reverb. ECHO and VERB on the track row are the same controls as in the rack, so the everyday moves stay one reach away. An effect that's off costs no processing at all.

![A track's effects rack: nine panels of knobs, from EQ and drive to grain shimmer and reverb.](/lab/karlheinz-fx.webp)

## Inside Live

karlheinz follows Live's tempo and transport, and its own play button drives Live's. Each track's macros and effect amounts are automatable, 129 parameters in all, grouped into banks for Push. Everything autosaves as you work, and the whole state is stored in the Live Set.

The interface is built to stay out of the way: a single presentation screen in graphite and brass, set in Ableton Sans so it looks at home in Live, with no patch cords in sight.

## karlheinz, the creature

The name was meant for two things. karlheinz is the instrument, and karlheinz was also going to be the creature in its visualizer: a living, breathing sound mass floating in a 3D grid. The visualizer didn't make it into the release, but this is how the prototype worked.

You don't turn its knobs directly. Drag the body to turn it, and whichever side faces you gets wetter. Shift-drag to slash a line through it, and a slot-machine reel spins (longer for a faster slash) and lands on one of the instrument's real parameters. Where the line cuts through the body decides which tracks it hits, and the deeper the cut, the bigger the change. Left alone, it keeps breathing: reverb, delay and tone drift on their own, and they swing harder for a while after you've been cutting into it. One button undoes every slash and puts every knob back where you had it.

![An early sketch of the creature, dented after a few slashes.](/lab/karlheinz-creature-sketch.webp)

This is where I started on something I'm especially interested in: a non-deterministic element in music software, a control you can play without knowing exactly what it will do.

## How it's built

The instrument is one big Max patch, roughly 8,500 objects, with small JavaScript helpers inside Max drawing the lanes, waveforms and sync rings. The visualizer prototype was drawn with Jitter and ran as its own app, talking to the instrument over OSC, so drawing it could never throw off the timing of the loops.

## Getting it

karlheinz ships as one self-contained, frozen .amxd device: no installer, no extra folders, no plug-in scan. Drag it onto a MIDI track in Live 12 (Suite, or Standard with the Max for Live add-on) and press play; a starter beat plays right away.

What ships is the instrument: the sampler and drum machine. The creature visualizer didn't make the final cut.

**$5. [Get karlheinz on itch.io](https://willkline.itch.io/karlheinz)**
`,
  tech: "Max/MSP, Max for Live, Jitter",
  url: null,
  imageUrl: "/lab/karlheinz-tracks.webp", // the main window with five tracks playing, captured in Live
  imageAlt: "karlheinz's main window in Live: four drum tracks looping at 4, 3, 5 and 7 beats and a synth pad on its own 5.5-second loop, all playing, with the SYNC strip counting down to when they line up again.",
};

async function main() {
  const slug = "karlheinz";
  const oldSlug = "polymetric-sequencer";
  const existing =
    (await db.labProject.findUnique({ where: { slug } })) ?? (await db.labProject.findUnique({ where: { slug: oldSlug } }));
  if (existing) {
    await db.labProject.update({ where: { id: existing.id }, data: { slug, ...entry } });
    return console.log(existing.slug === slug ? "Updated karlheinz in the Lab." : "Moved the polymetric sequencer to karlheinz in the Lab.");
  }
  const last = await db.labProject.findFirst({ orderBy: { sortOrder: "desc" }, select: { sortOrder: true } });
  await db.labProject.create({ data: { slug, ...entry, sortOrder: (last?.sortOrder ?? 0) + 1 } });
  console.log("Added karlheinz to the Lab.");
}
main().finally(() => db.$disconnect());
