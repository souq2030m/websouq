import type { NextConfig } from "next";

/** Hostinger shared FTP needs a static `out/` tree (see scripts/deploy-hostinger-souq.mjs). */
const hostinger = process.env.HOSTINGER_DEPLOY === "1";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  /* Windows FTP/export builds: single worker avoids flaky pages-manifest races */
  ...(hostinger
    ? {
        output: "export" as const,
        trailingSlash: true,
        images: { unoptimized: true },
        experimental: {
          cpus: 1,
        },
      }
    : {}),
};

export default nextConfig;
