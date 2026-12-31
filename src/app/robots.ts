import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/env";

export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  const base = siteConfig.siteUrl;
  return {
    rules: {
      userAgent: ["*", "GPTBot", "ChatGPT-User", "Google-Extended", "PerplexityBot", "ClaudeBot", "Applebot-Extended"],
      allow: "/",
      disallow: ["/master", "/api/"],
    },
    sitemap: `${base}/sitemap.xml`,
    host: base,
  };
}
