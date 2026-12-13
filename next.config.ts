import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // The footer's "last updated" month, stamped at build time (every push to main is a deploy).
  env: {
    BUILD_MONTH: new Date().toLocaleDateString("en-US", { month: "long", year: "numeric", timeZone: "America/New_York" }),
  },
  /* Album art is served locally from public/covers (scripts/fetch_catalog.py). */
  experimental: {
    // Admin uploads go through Server Actions (default limit 1MB). Vercel caps
    // function request bodies at 4.5MB, so match it; bigger files (video) will
    // need direct-to-Blob client uploads (see docs/STATUS.md).
    serverActions: { bodySizeLimit: "4.5mb" },
  },
  // Renamed Lab entries keep their old URLs: the "polymetric sequencer" teaser became karlheinz
  // (scripts/add-karlheinz-lab.ts), and the CRANK teaser became a section of THE BLACK BOX SUITE
  // (scripts/add-black-box-suite-lab.ts). Each script moves its row to the new slug. Since Dec 13 every suite plug-in
  // has its own page (/lab/black-box-suite/<plug-in>), so the old CRANK URL goes straight to CRANK's.
  async redirects() {
    return [
      { source: "/lab/polymetric-sequencer", destination: "/lab/karlheinz", permanent: true },
      { source: "/lab/crank", destination: "/lab/black-box-suite/crank", permanent: true },
    ];
  },
  // Pages point browsers at the generated /icon, but some link-preview crawlers and old browsers ask for
  // /favicon.ico directly, which 404'd. Serve the same icon there.
  async rewrites() {
    return [{ source: "/favicon.ico", destination: "/icon" }];
  },
};

export default nextConfig;
