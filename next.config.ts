import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Serve static assets from the GEO deployment directly so they load
  // correctly when pages are proxied through the main msg2ai.xyz site.
  assetPrefix: "https://msg2ai-geo.vercel.app",

  // The hotels page lives on ai-ambassador.xyz. The main msg2ai site already
  // sends /hotels there, so this older copy does the same.
  async redirects() {
    return [
      {
        source: "/hotels",
        destination: "https://www.ai-ambassador.xyz/hotels",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
