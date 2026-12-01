// One-off: adds the "coming soon" Woodshed card to the Lab. Safe to re-run (does nothing if it exists).
// STANDING PRINCIPLE (Will, refined Nov 30): the Lab is an educational showcase, not a storefront. A shipped product
// MAY get one plain text line with its price and a link to its listing ("$5. Get it on itch.io"). NO embedded
// checkout/buy widget, no sales pitch, no pricing tiers/bundles or "economic decision-making" on the Lab; a dedicated
// commerce page is the place for those. `url` stays a live demo or free project page.
import "dotenv/config";
import { db } from "../src/lib/db";

async function main() {
  const slug = "woodshed";
  if (await db.labProject.findUnique({ where: { slug } })) return console.log("Woodshed is already in the Lab.");
  const last = await db.labProject.findFirst({ orderBy: { sortOrder: "desc" }, select: { sortOrder: true } });
  await db.labProject.create({
    data: {
      slug,
      title: "Woodshed",
      status: "BUILDING",
      description: "Coming soon: a practice partner for musicians. It keeps time, listens along, and helps you get the hard bar right.",
      body: "## Coming soon\n\nWoodshed is a music practice partner, built for the hours between lessons and gigs.\n\nMore here when it's ready to play with.\n",
      sortOrder: (last?.sortOrder ?? 0) + 1,
    },
  });
  console.log("Added Woodshed to the Lab.");
}
main().finally(() => db.$disconnect());
