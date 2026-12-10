import { OG_ALT, OG_SIZE, renderOgCard } from "@/lib/og-card";
import { getDefaultTheme } from "@/lib/theme-setting";

// The link-preview card shown when willkline.net is pasted into iMessage, LinkedIn, Slack, etc. It is drawn in
// whichever theme the admin has made the site's default (/admin/theme; pop art until changed), so a new
// default changes the preview with no code change. Saving a new default revalidates the whole site (layout),
// which includes this image; `revalidate` is the backstop. The cards themselves live in src/lib/og-card.tsx.
export const alt = OG_ALT;
export const size = OG_SIZE;
export const contentType = "image/png";
export const revalidate = 300;

export default async function OpenGraphImage() {
  return renderOgCard(await getDefaultTheme());
}
