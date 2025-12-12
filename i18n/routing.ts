export const routing = {
  locales: ["en", "ar"],
  defaultLocale: "en",
} as const;

export type Locale = (typeof routing.locales)[number];

export const localeCookieName = "locale";
export const timeZoneCookieName = "tz";

export function isSupportedLocale(locale: string): locale is Locale {
  return (routing.locales as readonly string[]).includes(locale);
}

export function getLocaleDirection(locale: string): "ltr" | "rtl" {
  return locale === "ar" ? "rtl" : "ltr";
}
