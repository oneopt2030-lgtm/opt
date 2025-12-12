"use client";

import React, {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";

import { timeZoneCookieName } from "@/i18n/routing";

const TimeZoneContext = createContext<string | null>(null);

export function TimeZoneProvider({
  children,
  initialTimeZone,
}: {
  children: React.ReactNode;
  initialTimeZone: string | null;
}) {
  const [timeZone, setTimeZone] = useState<string | null>(initialTimeZone);

  useEffect(() => {
    const resolved = Intl.DateTimeFormat().resolvedOptions().timeZone ?? null;

    if (resolved && resolved !== timeZone) {
      setTimeZone(resolved);
    }

    if (resolved) {
      document.cookie = `${timeZoneCookieName}=${encodeURIComponent(resolved)}; path=/; max-age=${
        60 * 60 * 24 * 365
      }; samesite=lax`;
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const value = useMemo(() => timeZone, [timeZone]);

  return <TimeZoneContext.Provider value={value}>{children}</TimeZoneContext.Provider>;
}

export function useTimeZone() {
  return useContext(TimeZoneContext);
}
