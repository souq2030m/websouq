import type { NextRequest } from "next/server";

export function getClientIp(req: NextRequest): string {
  const fwd = req.headers.get("x-forwarded-for");
  if (fwd) return fwd.split(",")[0]?.trim() || "unknown";
  return req.headers.get("x-real-ip") || "unknown";
}

/**
 * Proxy-safe CSRF / same-origin guard for cookie-authenticated and JSON mutation routes.
 * - Blocks explicit cross-site browser requests (`Sec-Fetch-Site: cross-site`).
 * - Trusts browser-enforced `Sec-Fetch-Site: same-origin` (cannot be spoofed by JS and works behind any reverse proxy).
 * - Otherwise validates `Origin` against all forwarded/local server host headers.
 * - Falls back to requiring `X-Requested-With: XMLHttpRequest` when no `Origin` header is present.
 */
export function isSameOriginSafe(req: NextRequest): boolean {
  const secFetchSite = req.headers.get("sec-fetch-site")?.toLowerCase().trim();
  if (secFetchSite === "cross-site") {
    return false;
  }
  if (secFetchSite === "same-origin") {
    return true;
  }

  const origin = req.headers.get("origin");
  const candidateHosts = [
    ...(req.headers.get("x-forwarded-host")?.split(",") ?? []),
    req.headers.get("host") ?? "",
    req.nextUrl.host ?? "",
  ]
    .map((h) => h.trim().toLowerCase())
    .filter(Boolean);

  if (origin) {
    try {
      const originHost = new URL(origin).host.toLowerCase();
      return candidateHosts.includes(originHost);
    } catch {
      return false;
    }
  }

  return req.headers.get("x-requested-with") === "XMLHttpRequest";
}
