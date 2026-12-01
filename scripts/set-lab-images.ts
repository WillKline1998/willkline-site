// One-off: sets the Lab image (card thumbnail + page hero) on entries that have no add-script of their own
// carrying one. Safe to re-run; edit here and re-run. Entries with their own add-script set their image there
// (add-karlheinz-lab.ts, add-black-box-suite-lab.ts).
// Images are static files in public/lab/, 16:9 so cards line up, referenced by path (same as Album.coverUrl and
// public/covers). Only real material: live-site captures, the project's own README screenshots, the site's own art.
// Woodshed has none on purpose: its repo is private and it's an unannounced teaser (Will hasn't shown it yet).
// STANDING PRINCIPLE (Will, refined Nov 30): the Lab is an educational showcase, not a storefront. A shipped product
// MAY get one plain text line with its price and a link to its listing ("$5. Get it on itch.io"). NO embedded
// checkout/buy widget, no sales pitch, no pricing tiers/bundles or "economic decision-making" on the Lab; a dedicated
// commerce page is the place for those. `url` stays a live demo or free project page.
import "dotenv/config";
import { db } from "../src/lib/db";

const images: Record<string, { imageUrl: string; imageAlt: string }> = {
  // Captured from the live home page (pop art theme), 1600x900.
  "willkline-net": {
    imageUrl: "/lab/willkline-net.webp",
    imageAlt: "The willkline.net home page in the pop art theme: a photo of Will, the sidebar, and the around-the-site boxes.",
  },
  // The widget screenshot from Headroom's own README (headroom/docs/screenshots/widget.png).
  headroom: {
    imageUrl: "/lab/headroom.webp",
    imageAlt: "The Headroom widget: bars for the current session and the week, each with its reset time.",
  },
  // DingDong's own face art (public/dingdong/dingdong-happy.svg), rendered on black.
  dingdong: {
    imageUrl: "/lab/dingdong.webp",
    imageAlt: "DingDong: a small beige computer monitor with a green smiling face on its screen.",
  },
};

async function main() {
  for (const [slug, data] of Object.entries(images)) {
    const r = await db.labProject.updateMany({ where: { slug }, data });
    console.log(r.count ? `Set the image on ${slug}.` : `No Lab entry ${slug}; skipped.`);
  }
}
main().finally(() => db.$disconnect());
