import { describe, expect, it } from "vitest";
import { format, localizedPath, switchLocalePath } from "@/i18n/config";
import ar from "@/i18n/dictionaries/ar";
import en from "@/i18n/dictionaries/en";

/** Shape of a dictionary: keys, array lengths and leaf types, but not the text. */
function shape(value: unknown): unknown {
  if (Array.isArray(value)) return value.map(shape);
  if (value && typeof value === "object") {
    return Object.fromEntries(Object.entries(value).map(([k, v]) => [k, shape(v)]));
  }
  return typeof value;
}

describe("i18n", () => {
  it("has the same structure in Arabic and English", () => {
    expect(shape(ar)).toEqual(shape(en));
  });

  it("keeps placeholders in both languages", () => {
    expect(ar.gallery.results).toContain("{count}");
    expect(format(en.gallery.results, { count: 3 })).toBe("3 designs");
  });

  it("switches language while keeping the page", () => {
    expect(switchLocalePath("/ar/designs/ahmed-abeer", "en")).toBe("/en/designs/ahmed-abeer");
    expect(switchLocalePath("/en", "ar")).toBe("/ar");
    expect(switchLocalePath("/designs", "en")).toBe("/en/designs");
  });

  it("builds localized paths", () => {
    expect(localizedPath("ar")).toBe("/ar");
    expect(localizedPath("en", "/contact")).toBe("/en/contact");
  });
});
