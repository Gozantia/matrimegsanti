import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import {
  detectLocale,
  LOCALE_COOKIE,
  SUPPORTED_LOCALES,
} from "@/lib/i18n";

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  const hasLocalePrefix = SUPPORTED_LOCALES.some(
    (locale) => pathname === `/${locale}` || pathname.startsWith(`/${locale}/`)
  );

  if (hasLocalePrefix) {
    return NextResponse.next();
  }

  const locale = detectLocale({
    cookieLocale: request.cookies.get(LOCALE_COOKIE)?.value,
    countryCode: request.headers.get("x-vercel-ip-country"),
    acceptLanguage: request.headers.get("accept-language"),
  });

  const redirectUrl = new URL(
    `/${locale}${pathname === "/" ? "" : pathname}`,
    request.url
  );
  redirectUrl.search = request.nextUrl.search;

  return NextResponse.redirect(redirectUrl);
}

export const config = {
  matcher: [
    "/((?!api|_next/static|_next/image|studio|favicon.ico|.*\\..*).*)",
  ],
};
