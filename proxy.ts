import { NextResponse } from "next/server"
import type { NextRequest } from "next/server"

const LOCALES = ["en", "ru", "uz"]
const DEFAULT_LOCALE = "en"

function getLocale(request: NextRequest): string {
  const pathname = request.nextUrl.pathname

  // Check if locale is already in URL
  for (const locale of LOCALES) {
    if (pathname.startsWith(`/${locale}/`) || pathname === `/${locale}`) {
      return locale
    }
  }

  // Check accept-language header
  const acceptLanguage = request.headers.get("accept-language") || ""
  for (const locale of LOCALES) {
    if (acceptLanguage.includes(locale)) {
      return locale
    }
  }

  return DEFAULT_LOCALE
}

export function proxy(request: NextRequest) {
  const pathname = request.nextUrl.pathname

  // Skip middleware for static files and API routes
  if (pathname.startsWith("/_next") || pathname.startsWith("/api") || pathname.includes(".")) {
    return NextResponse.next()
  }

  // Check if a locale is already present in the URL
  const localeFromPath = LOCALES.find((locale) => pathname.startsWith(`/${locale}`))

  if (!localeFromPath) {
    const locale = getLocale(request)
    return NextResponse.redirect(new URL(`/${locale}${pathname === "/" ? "" : pathname}`, request.url))
  }

  return NextResponse.next()
}

export const config = {
  matcher: ["/((?!_next|api|.*\\..*).*)"],
}
