import { cookies } from "next/headers";
import { notFound } from "next/navigation";
import { NextIntlClientProvider } from "next-intl";
import { getMessages, setRequestLocale } from "next-intl/server";

import { TimeZoneProvider } from "@/components/TimeZoneProvider";
import { isSupportedLocale, routing, timeZoneCookieName } from "@/i18n/routing";

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  if (!isSupportedLocale(locale)) {
    notFound();
  }

  setRequestLocale(locale);

  const messages = await getMessages();
  const timeZone = (await cookies()).get(timeZoneCookieName)?.value ?? null;

  return (
    <NextIntlClientProvider locale={locale} messages={messages}>
      <TimeZoneProvider initialTimeZone={timeZone}>{children}</TimeZoneProvider>
    </NextIntlClientProvider>
  );
}
