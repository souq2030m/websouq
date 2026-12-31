import type { NextConfig } from "next";
import { PLATFORM_ASSETS, PLATFORM_PAGES, siteConfig } from "./src/lib/env";

const platform = siteConfig.platformOrigin;
const anyOf = (segments: string[]) => `/:segment(${segments.join("|")})/:path*`;
const noStore = [
  { key: "Cache-Control", value: "private, no-cache, no-store, must-revalidate, max-age=0" },
  { key: "Pragma", value: "no-cache" },
];
const immutable = [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }];

const nextConfig: NextConfig = {
  reactStrictMode: true,
  devIndicators: false,
  compress: true,
  poweredByHeader: false,
  eslint: { ignoreDuringBuilds: true },
  experimental: { optimizePackageImports: ["lucide-react", "motion/react"] },
  images: { formats: ["image/avif", "image/webp"], minimumCacheTTL: 31536000 },
  async redirects() {
    return [
      { source: "/masteradmin/:path*", destination: "/master/:path*", permanent: false },
      {
        source: "/",
        has: [{ type: "query", key: "store" }],
        destination: "/storefront",
        permanent: false,
      },
    ];
  },
  async rewrites() {
    return {
      beforeFiles: [],
      // After public/ files, so this site's own images win over platform files.
      afterFiles: [
        // Neutral SPA shell: other upstream paths inject the backend host's own store SEO.
        { source: anyOf(PLATFORM_PAGES), destination: `${platform}/index.html` },
        { source: anyOf(PLATFORM_ASSETS), destination: `${platform}/:segment/:path*` },
        {
          source: "/:file([^/]+\\.(?:jpe?g|png|webp|ico)|(?:vite-chunk-resolve|spa-bundle|chunk)[\\w-]*\\.php)",
          destination: `${platform}/:file`,
        },
      ],
      fallback: [{ source: "/api/:path*", destination: `${platform}/api/:path*` }],
    };
  },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=()" },
          { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
          { key: "X-DNS-Prefetch-Control", value: "on" },
          { key: "Cross-Origin-Opener-Policy", value: "same-origin-allow-popups" },
        ],
      },
      // HTML pages must never serve stale shells after deploy
      ...["/", "/:locale(ar|en)/:path*"].map((source) => ({ source, headers: noStore })),
      ...["images", "videos", "logos"].map((dir) => ({ source: `/${dir}/:path*`, headers: immutable })),
    ];
  },
  ...(process.env.NEXT_OUTPUT_STANDALONE === "true" ? { output: "standalone" as const } : {}),
  transpilePackages: ["motion"],
};

export default nextConfig;
