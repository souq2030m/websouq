import { NextRequest, NextResponse } from "next/server";
import { defaultLocale, isLocale } from "@/i18n/config";
import { PLATFORM_ASSETS, PLATFORM_PAGES } from "@/lib/env";

const PASSTHROUGH = new Set(["_next", "api", ...PLATFORM_PAGES, ...PLATFORM_ASSETS]);

/** Every public path leads to the single Coming Soon page. */
export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const segment = pathname.split("/")[1];

  if (PASSTHROUGH.has(segment) || pathname.includes(".") || (isLocale(segment) && pathname === `/${segment}`)) {
    return NextResponse.next();
  }

  const url = request.nextUrl.clone();
  url.pathname = `/${isLocale(segment) ? segment : defaultLocale}`;
  return NextResponse.redirect(url);
}

export const config = {
  matcher: ["/((?!_next/static|favicon.ico|assets/|api/).*)"],
};
