import { PLATFORM_ASSETS, PLATFORM_PAGES, PLATFORM_ROOT_FILE, siteConfig } from "@/lib/env";

// Next's external rewrites intermittently return empty 200 bodies on this host,
// so platform traffic is buffered here and failed reads are retried.
export const dynamic = "force-dynamic";

const PREFIX = "/api/platform-proxy";
const DROP_REQUEST = /^(host|connection|content-length|accept-encoding|transfer-encoding|keep-alive|upgrade|expect|te|rsc|x-middleware.*|x-invoke.*|x-nextjs.*|next-.*)$/i;
const DROP_RESPONSE = /^(connection|content-length|content-encoding|transfer-encoding|keep-alive|alt-svc|set-cookie|strict-transport-security)$/i;
const MAX_BODY = 50 * 1024 * 1024;
const NO_BODY = new Set([204, 205, 304]);

function upstreamPath(pathname: string) {
  const path = pathname.startsWith(`${PREFIX}/`) ? pathname.slice(PREFIX.length) : pathname;
  const segment = path.split("/")[1] || "";
  if (path === "/index.html" || PLATFORM_PAGES.includes(segment)) return "/index.html";
  if (segment === "api" || PLATFORM_ASSETS.includes(segment) || PLATFORM_ROOT_FILE.test(path.slice(1))) return path;
  return null;
}

const fail = (status: number, error: string) =>
  Response.json({ error }, { status, headers: { "Cache-Control": "no-store" } });

async function load(url: URL, init: RequestInit, isApi: boolean) {
  const readOnly = init.method === "GET";
  const tries = readOnly ? 3 : 1;
  for (let attempt = 1; ; attempt++) {
    const last = attempt === tries;
    try {
      const res = await fetch(url, { ...init, signal: AbortSignal.timeout(isApi ? 60_000 : 20_000) });
      const body = await res.arrayBuffer();
      const broken = (res.status === 200 && body.byteLength === 0) || [502, 503, 504].includes(res.status);
      if (!broken || last) return { res, body };
    } catch (error) {
      if (last) throw error;
    }
    await new Promise((resolve) => setTimeout(resolve, 150 * attempt));
  }
}

async function proxy(request: Request) {
  const { pathname, search } = new URL(request.url);
  const path = upstreamPath(pathname);
  if (!path) return fail(404, "Not found");
  const url = new URL(path + search, siteConfig.platformOrigin);
  if (url.origin !== new URL(siteConfig.platformOrigin).origin) return fail(400, "Bad request");

  const headers = new Headers();
  request.headers.forEach((value, key) => {
    if (!DROP_REQUEST.test(key)) headers.set(key, value);
  });

  const hasBody = !["GET", "HEAD"].includes(request.method);
  if (Number(request.headers.get("content-length") || 0) > MAX_BODY) return fail(413, "Request too large");
  const payload = hasBody ? await request.arrayBuffer() : undefined;
  if (payload && payload.byteLength > MAX_BODY) return fail(413, "Request too large");

  try {
    const { res, body } = await load(
      url,
      { method: request.method, headers, body: payload, redirect: "manual", cache: "no-store" },
      path.startsWith("/api"),
    );
    const out = new Headers();
    res.headers.forEach((value, key) => {
      if (!DROP_RESPONSE.test(key)) out.set(key, value);
    });
    for (const cookie of res.headers.getSetCookie()) out.append("set-cookie", cookie);
    const empty = request.method === "HEAD" || NO_BODY.has(res.status);
    return new Response(empty ? null : body, { status: res.status, headers: out });
  } catch {
    return fail(502, "Service unavailable");
  }
}

export { proxy as GET, proxy as HEAD, proxy as POST, proxy as PUT, proxy as PATCH, proxy as DELETE, proxy as OPTIONS };
