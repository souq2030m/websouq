import type { MetadataRoute } from "next";
import { locales } from "@/i18n/config";
import { siteConfig } from "@/lib/env";

export const dynamic = "force-static";

const paths = [
  "",
  "/about",
  "/services",
  "/projects",
  "/themes",
  "/pricing",
  "/blog",
  "/install-guide",
  "/faq",
  "/payment-terms",
  "/shipping-terms",
  "/privacy-policy",
  "/return-refund-policy",
  "/contact",
] as const;

export default function sitemap(): MetadataRoute.Sitemap {
  const base = siteConfig.siteUrl;
  const now = new Date();

  return locales.flatMap((locale) =>
    paths.map((path) => {
      const loc = `${base}/${locale}${path}`;
      return {
        url: loc,
        lastModified: now,
        changeFrequency: path === "" ? "weekly" : "monthly",
        priority: path === "" ? 1 : path === "/contact" ? 0.9 : 0.75,
        alternates: {
          languages: Object.fromEntries(
            locales.map((l) => [l, `${base}/${l}${path}`]),
          ),
        },
      };
    }),
  );
}
