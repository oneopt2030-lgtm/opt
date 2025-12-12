import { NextRequest, NextResponse } from "next/server";

import { detectLocale, normalizeLocale } from "./i18n/detect";
import {
  isSupportedLocale,
  Locale,
  localeCookieName,
  timeZoneCookieName,
} from "./i18n/routing";

function stripLocaleFromPathname(pathname: string): string {
  const parts = pathname.split("/");
  const maybeLocale = parts[1] ?? "";
  if (isSupportedLocale(maybeLocale)) {
    const rest = parts.slice(2).join("/");
    return `/${rest}`.replace(/\/$/, "") || "/";
  }
  return pathname;
}

function getLocaleFromQueryParam(value: string | null): Locale | null {
  if (!value) return null;
  const normalized = normalizeLocale(value);
  return isSupportedLocale(normalized) ? normalized : null;
}

export function middleware(request: NextRequest) {
  const url = request.nextUrl;
  const { pathname } = url;

  const queryLocaleRaw = url.searchParams.get("locale") ?? url.searchParams.get("lang");
  const queryLocale = getLocaleFromQueryParam(queryLocaleRaw);

  const cookieLocale =
    request.cookies.get(localeCookieName)?.value ??
    request.cookies.get("NEXT_LOCALE")?.value;

  const timeZoneFromQuery = url.searchParams.get("tz");

  const pathnameParts = pathname.split("/");
  const pathnameLocale = pathnameParts[1] ?? "";
  const localeFromPathname = isSupportedLocale(pathnameLocale) ? pathnameLocale : null;
  const hasLocalePrefix = localeFromPathname !== null;

  const locale = hasLocalePrefix
    ? (queryLocale ?? localeFromPathname)
    : detectLocale({
        queryLocale: queryLocaleRaw,
        cookieLocale,
        acceptLanguageHeader: request.headers.get("accept-language"),
      });

  const cleanedSearchParams = new URLSearchParams(url.searchParams);
  cleanedSearchParams.delete("locale");
  cleanedSearchParams.delete("lang");
  cleanedSearchParams.delete("tz");

  const restPathname = stripLocaleFromPathname(pathname);
  const desiredPathname = `/${locale}${restPathname === "/" ? "" : restPathname}`;

  const shouldRedirect =
    desiredPathname !== pathname || cleanedSearchParams.toString() !== url.searchParams.toString();

  const response = shouldRedirect
    ? (() => {
        const redirectUrl = url.clone();
        redirectUrl.pathname = desiredPathname;
        redirectUrl.search = cleanedSearchParams.size
          ? `?${cleanedSearchParams.toString()}`
          : "";
        return NextResponse.redirect(redirectUrl);
      })()
    : (() => {
        const requestHeaders = new Headers(request.headers);
        requestHeaders.set("x-locale", locale);
        return NextResponse.next({
          request: {
            headers: requestHeaders,
          },
        });
      })();

  response.cookies.set(localeCookieName, locale, {
    path: "/",
    maxAge: 60 * 60 * 24 * 365,
  });

  if (timeZoneFromQuery) {
    response.cookies.set(timeZoneCookieName, timeZoneFromQuery, {
      path: "/",
      maxAge: 60 * 60 * 24 * 365,
    });
  }

  return response;
}

export const config = {
  matcher: ["/((?!_next|.*\\..*|api).*)"],
};
