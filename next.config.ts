import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* Album art is served locally from public/covers (scripts/fetch_catalog.py). */
  experimental: {
    // Admin uploads go through Server Actions (default limit 1MB). Vercel caps
    // function request bodies at 4.5MB, so match it; bigger files (video) will
    // need direct-to-Blob client uploads (see docs/STATUS.md).
    serverActions: { bodySizeLimit: "4.5mb" },
  },
  // The Lab's "polymetric sequencer" teaser was renamed karlheinz (scripts/add-karlheinz-lab.ts moves the row).
  async redirects() {
    return [{ source: "/lab/polymetric-sequencer", destination: "/lab/karlheinz", permanent: true }];
  },
};

export default nextConfig;
