import type { NextConfig } from "next";

const MSG2AI = "https://www.msg2.ai";
const AI_AMBASSADOR = "https://www.ai-ambassador.xyz";

/**
 * This older copy of the msg2ai site is retired. Every page opens its current
 * version instead: the product pages on ai-ambassador.xyz, the rest on
 * msg2.ai. Only /robots.txt is still served here, so crawlers can follow the
 * redirects.
 */
const nextConfig: NextConfig = {
  async redirects() {
    return [
      ...["hotels", "vacation-rentals", "events"].map((path) => ({
        source: `/${path}`,
        destination: `${AI_AMBASSADOR}/${path}`,
        permanent: true,
      })),
      { source: "/pricing", destination: `${MSG2AI}/#pricing`, permanent: true },
      { source: "/contact", destination: `${MSG2AI}/#demo`, permanent: true },
      { source: "/about", destination: `${MSG2AI}/about`, permanent: true },
      // The three posts were moved to msg2.ai under the same addresses.
      ...[
        "no-app-required-guest-messaging",
        "ai-guest-messaging-small-hotels-guide",
        "sms-vs-whatsapp-event-communication",
      ].map((slug) => ({
        source: `/blog/${slug}`,
        destination: `${MSG2AI}/blog/${slug}`,
        permanent: true,
      })),
      // Everything else, the home page included.
      { source: "/", destination: MSG2AI, permanent: true },
      {
        source: "/:path((?!robots\\.txt$|_next/).*)",
        destination: MSG2AI,
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
