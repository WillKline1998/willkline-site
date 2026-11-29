// One-off: adds (or refreshes) the CRANK "coming soon" card in the Lab. Safe to re-run; edit the text here and
// re-run to update the entry (the Lab card is a snapshot, not a changelog). Deliberately a teaser, in the same
// shape as karlheinz's first "polymetric sequencer" card: the full write-up comes when it ships.
// No live link: it isn't released yet. Tech chips follow the Lab rule: what CRANK is made of, not what built it.
// STANDING PRINCIPLE (Will): Lab entries never include price/store links/commerce framing — lab = educational
// showcase only, product pages are the place for that. No prices, no itch.io/Gumroad/store URLs, no "buy"/"for sale";
// `url` is only ever a live demo or free project page. This holds after release too, not just while unreleased.
import "dotenv/config";
import { db } from "../src/lib/db";

const entry = {
  title: "CRANK",
  status: "BUILDING",
  description:
    "A degradation plugin with one big knob that goes to 11. The first of a few black-box music tools. That's all we're saying for now.",
  body: `## Not much to see yet

It started with a MicroKorg patch so touchy that the same key never sounded the same way twice.

Turn the crank and the sound tears itself apart: louder and dirtier every time, never quite the same way.

More here when it's ready to play with.
`,
  tech: "RNBO, JUCE, Max/MSP",
  url: null,
};

async function main() {
  const slug = "crank";
  if (await db.labProject.findUnique({ where: { slug } })) {
    await db.labProject.update({ where: { slug }, data: entry });
    return console.log("Updated CRANK in the Lab.");
  }
  const last = await db.labProject.findFirst({ orderBy: { sortOrder: "desc" }, select: { sortOrder: true } });
  await db.labProject.create({ data: { slug, ...entry, sortOrder: (last?.sortOrder ?? 0) + 1 } });
  console.log("Added CRANK to the Lab.");
}
main().finally(() => db.$disconnect());
