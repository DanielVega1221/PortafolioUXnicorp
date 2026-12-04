import { MetadataRoute } from "next";

// Bots we want to read the site. Each `User-Agent` group replaces the `*`
// group in robots.txt, so they must repeat `Disallow: /api/` themselves.
const ALLOWED_BOTS = [
  "GPTBot",
  "OAI-SearchBot",
  "ChatGPT-User",
  "ClaudeBot",
  "Claude-Web",
  "PerplexityBot",
  "Google-Extended",
];

// Scrapers that resell our content without sending traffic back.
const BLOCKED_BOTS = [
  "Bytespider",
  "Amazonbot",
  "CCBot",
  "PetalBot",
  "meta-externalagent",
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/api/"],
      },
      ...ALLOWED_BOTS.map((userAgent) => ({
        userAgent,
        allow: "/",
        disallow: ["/api/"],
      })),
      ...BLOCKED_BOTS.map((userAgent) => ({
        userAgent,
        disallow: "/",
      })),
    ],
    sitemap: "https://uxnicorp.com/sitemap.xml",
    host: "https://uxnicorp.com",
  };
}
