import { NextRequest, NextResponse } from "next/server";
import { defaultLocale, isLocale } from "@/i18n/config";
import { PLATFORM_ASSETS, PLATFORM_PAGES } from "@/lib/env";

const PASSTHROUGH = new Set(["_next", "api", "icon", "opengraph-image", "twitter-image", ...PLATFORM_PAGES, ...PLATFORM_ASSETS]);
const NO_STORE = "private, no-cache, no-store, must-revalidate, max-age=0";

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const segment = pathname.split("/")[1];

  if (PASSTHROUGH.has(segment) || pathname.includes(".")) {
    return NextResponse.next();
  }

  if (isLocale(segment)) {
    const res = NextResponse.next();
    res.headers.set("Cache-Control", NO_STORE);
    res.headers.set("Pragma", "no-cache");
    return res;
  }

  const url = request.nextUrl.clone();
  url.pathname = `/${defaultLocale}${pathname === "/" ? "" : pathname}`;
  const redirect = NextResponse.redirect(url);
  redirect.headers.set("Cache-Control", NO_STORE);
  return redirect;
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico|assets/|api/).*)"],
};
