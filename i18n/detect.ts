import { isSupportedLocale, Locale, routing } from "./routing";

export function normalizeLocale(locale: string): string {
  return locale.trim().toLowerCase().split(/[-_]/)[0] ?? "";
}

export function parseAcceptLanguage(headerValue: string | null | undefined): string[] {
  if (!headerValue) return [];

  return headerValue
    .split(",")
    .map((part) => part.trim())
    .filter(Boolean)
    .map((part) => part.split(";")[0] ?? "")
    .map(normalizeLocale)
    .filter(Boolean);
}

export function detectLocale(params: {
  queryLocale?: string | null;
  cookieLocale?: string | null;
  acceptLanguageHeader?: string | null;
}): Locale {
  const query = params.queryLocale ? normalizeLocale(params.queryLocale) : null;
  if (query && isSupportedLocale(query)) return query;

  const cookie = params.cookieLocale ? normalizeLocale(params.cookieLocale) : null;
  if (cookie && isSupportedLocale(cookie)) return cookie;

  const accepted = parseAcceptLanguage(params.acceptLanguageHeader);
  for (const candidate of accepted) {
    if (isSupportedLocale(candidate)) return candidate;
  }

  return routing.defaultLocale;
}
