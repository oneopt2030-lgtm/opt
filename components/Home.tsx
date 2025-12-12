"use client";

import { useLocale, useTranslations } from "next-intl";

import { formatDateTime, formatNumber } from "@/lib/format";

import LocaleSwitcher from "./LocaleSwitcher";
import { useTimeZone } from "./TimeZoneProvider";

export default function Home() {
  const t = useTranslations("Home");
  const locale = useLocale();
  const timeZone = useTimeZone();

  const now = new Date();

  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex min-h-screen w-full max-w-3xl flex-col items-center justify-center gap-8 bg-white px-16 py-32 dark:bg-black">
        <header className="flex w-full items-start justify-between gap-6 rtl:flex-row-reverse">
          <div className="flex flex-col gap-2 rtl:text-right">
            <h1 className="text-2xl font-semibold leading-10 tracking-tight text-black dark:text-zinc-50">
              {t("title")}
            </h1>
            <p className="text-sm text-zinc-600 dark:text-zinc-300">{t("subtitle")}</p>
          </div>
          <LocaleSwitcher />
        </header>

        <section className="flex w-full flex-col gap-4 rounded border border-zinc-100 bg-zinc-50 p-6 dark:border-zinc-900 dark:bg-zinc-950 rtl:text-right">
          <div className="flex items-center justify-between gap-4 rtl:flex-row-reverse">
            <span className="text-sm text-zinc-600 dark:text-zinc-300">
              {t("timeZoneLabel")}
            </span>
            <span className="text-sm text-zinc-900 dark:text-zinc-50">
              {timeZone ?? t("unknownTimeZone")}
            </span>
          </div>

          <div className="flex items-center justify-between gap-4 rtl:flex-row-reverse">
            <span className="text-sm text-zinc-600 dark:text-zinc-300">
              {t("currentDateLabel")}
            </span>
            <span className="text-sm text-zinc-900 dark:text-zinc-50">
              {formatDateTime({ date: now, locale, timeZone })}
            </span>
          </div>

          <div className="flex items-center justify-between gap-4 rtl:flex-row-reverse">
            <span className="text-sm text-zinc-600 dark:text-zinc-300">
              {t("currentNumberLabel")}
            </span>
            <span className="text-sm text-zinc-900 dark:text-zinc-50">
              {formatNumber(1234567.89, locale)}
            </span>
          </div>
        </section>
      </main>
    </div>
  );
}
