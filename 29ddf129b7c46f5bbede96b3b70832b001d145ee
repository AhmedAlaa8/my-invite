import { describe, expect, it } from "vitest";
import { designs } from "@/data/designs";
import { filterGallery, normalizeSearch } from "@/lib/gallery";
import { toGalleryItem } from "@/lib/gallery-items";

const items = designs.map((d) => toGalleryItem(d, "en"));
const run = (
  filter: Parameters<typeof filterGallery>[1]["filter"],
  query = "",
  sort: "featured" | "newest" = "featured",
) => filterGallery(items, { filter, query, sort }).map((i) => i.slug);

describe("gallery filtering", () => {
  it("shows everything for All Designs, the default design first, then featured", () => {
    const all = run("all");
    expect(all).toHaveLength(designs.length);
    expect(all.slice(0, 2)).toEqual(["yousef-maryam", "ahmed-abeer"]);
  });

  it("filters by product", () => {
    expect(run("entry-pass").every((s) => s.endsWith("-pass"))).toBe(true);
    expect(run("wedding-invitation")).not.toContain("burgundy-monogram-pass");
  });

  it("filters by language", () => {
    // The default design is published in both languages, so it appears under both.
    expect(run("en").sort()).toEqual(["adam-sarah", "english-collection", "omar-lina", "yousef-maryam"]);
    expect(run("ar")).toContain("yousef-maryam");
    expect(run("ar")).not.toContain("adam-sarah");
  });

  it.each(["gold", "beige", "burgundy", "emerald", "pink"] as const)("has designs for the %s filter", (color) => {
    expect(run(color).length).toBeGreaterThan(0);
  });

  it("searches across languages, colours and styles", () => {
    expect(run("all", "emerald")).toEqual(expect.arrayContaining(["omar-nada", "omar-lina"]));
    expect(run("all", "زمردي")).toEqual(expect.arrayContaining(["omar-nada", "omar-lina"]));
    expect(run("all", "wax seal")).toEqual(["yousef-maryam-wax-seal"]);
    expect(run("all", "default design")).toEqual(["yousef-maryam"]);
    expect(run("all", "التصميم الافتراضي")).toEqual(["yousef-maryam"]);
  });

  it("matches Arabic names regardless of hamza and taa marbuta", () => {
    expect(normalizeSearch("أحمد")).toBe(normalizeSearch("احمد"));
    expect(run("all", "احمد")).toEqual(expect.arrayContaining(["ahmed-abeer", "ahmed-sara"]));
    expect(run("all", "ساره")).toEqual(expect.arrayContaining(["mahmoud-sara"]));
  });

  it("combines a filter with a search", () => {
    expect(run("entry-pass", "burgundy")).toEqual(expect.arrayContaining(["burgundy-monogram-pass"]));
    expect(run("entry-pass", "burgundy")).not.toContain("omar-nada");
  });

  it("returns nothing for an unmatched query", () => {
    expect(run("all", "zzzz-no-match")).toEqual([]);
  });

  it("sorts newest by asset sequence", () => {
    const newest = run("all", "", "newest");
    expect(newest[0]).toBe("yousef-maryam"); // the approved design, added last
    expect(newest[1]).toBe("omar-lina"); // file 19
    expect(newest.at(-1)).toBe("amr-jana-pass"); // file 01
  });
});
