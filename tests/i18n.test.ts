import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

import { detectLocale } from "../i18n/detect";
import { getLocaleDirection, routing } from "../i18n/routing";

describe("i18n locale detection", () => {
  it("prefers query locale over cookies and Accept-Language", () => {
    expect(
      detectLocale({
        queryLocale: "ar",
        cookieLocale: "en",
        acceptLanguageHeader: "en-US,en;q=0.9",
      }),
    ).toBe("ar");
  });

  it("falls back to cookie locale when query is missing", () => {
    expect(
      detectLocale({
        cookieLocale: "ar",
        acceptLanguageHeader: "en-US,en;q=0.9",
      }),
    ).toBe("ar");
  });

  it("falls back to Accept-Language when query and cookie are missing", () => {
    expect(
      detectLocale({
        acceptLanguageHeader: "ar-EG,ar;q=0.9,en-US;q=0.8",
      }),
    ).toBe("ar");
  });

  it("falls back to default locale when nothing matches", () => {
    expect(detectLocale({ acceptLanguageHeader: "fr-FR,fr;q=0.9" })).toBe(
      routing.defaultLocale,
    );
  });
});

describe("RTL support", () => {
  it("marks Arabic as rtl", () => {
    expect(getLocaleDirection("ar")).toBe("rtl");
    expect(getLocaleDirection("en")).toBe("ltr");
  });

  it("contains custom rtl layout helper classes in globals.css", () => {
    const css = readFileSync("./app/globals.css", "utf8");

    expect(css).toContain("html[dir=\"rtl\"] .rtl\\:flex-row-reverse");
    expect(css).toContain("html[dir=\"rtl\"] .rtl\\:text-right");
  });
});
