import { DateTime } from "luxon";

export function formatNumber(value: number, locale: string) {
  return new Intl.NumberFormat(locale).format(value);
}

export function formatDateTime(params: {
  date: Date;
  locale: string;
  timeZone?: string | null;
}) {
  const {date, locale, timeZone} = params;

  const zoned = DateTime.fromJSDate(date, {
    zone: timeZone || "utc",
  });

  return zoned.setLocale(locale).toLocaleString(DateTime.DATETIME_MED_WITH_SECONDS);
}
