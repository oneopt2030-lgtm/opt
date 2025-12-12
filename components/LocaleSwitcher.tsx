"use client";

import { useLocale, useTranslations } from "next-intl";
import { usePathname, useRouter } from "next/navigation";

import { Locale, routing } from "@/i18n/routing";

function switchLocale(pathname: string, nextLocale: Locale) {
  const segments = pathname.split("/");
  const currentLocale = segments[1];

  if (routing.locales.includes(currentLocale as Locale)) {
    segments[1] = nextLocale;
    return segments.join("/") || `/${nextLocale}`;
  }

  return `/${nextLocale}${pathname === "/" ? "" : pathname}`;
}

export default function LocaleSwitcher() {
  const t = useTranslations("Home");
  const locale = useLocale() as Locale;

  const router = useRouter();
  const pathname = usePathname();

  return (
    <label className="flex items-center gap-2 text-sm rtl:flex-row-reverse">
      <span className="text-zinc-600 dark:text-zinc-300">{t("languageLabel")}</span>
      <select
        className="rounded border border-zinc-200 bg-white px-2 py-1 text-sm text-zinc-900 dark:border-zinc-800 dark:bg-black dark:text-zinc-50"
        value={locale}
        onChange={(e) => {
          const nextLocale = e.target.value as Locale;
          router.push(switchLocale(pathname, nextLocale));
        }}
      >
        {routing.locales.map((l) => (
          <option key={l} value={l}>
            {l.toUpperCase()}
          </option>
        ))}
      </select>
    </label>
  );
}
