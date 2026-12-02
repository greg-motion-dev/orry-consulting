import type { NextConfig } from "next";
import { NOINDEX_DIRECTIVES, SITE_IS_INDEXABLE } from "./src/config/site";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  async headers() {
    if (SITE_IS_INDEXABLE) {
      return [];
    }
    return [
      {
        source: "/:path*",
        headers: [{ key: "X-Robots-Tag", value: NOINDEX_DIRECTIVES }],
      },
    ];
  },
};

export default nextConfig;
