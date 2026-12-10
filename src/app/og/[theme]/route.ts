import { renderOgCard } from "@/lib/og-card";
import { THEMES, isThemeId } from "@/lib/themes";

// Every theme's link-preview card, for looking at them side by side: /og/pop-art, /og/demo, /og/original.
// The one crawlers actually get is /opengraph-image (the admin's default theme).
export const dynamicParams = false;

export function generateStaticParams() {
  return THEMES.map((t) => ({ theme: t.id }));
}

export async function GET(_req: Request, { params }: RouteContext<"/og/[theme]">) {
  const { theme } = await params;
  if (!isThemeId(theme)) return new Response("Not found", { status: 404 });
  return renderOgCard(theme);
}
