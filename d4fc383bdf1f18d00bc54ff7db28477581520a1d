import { expect, test } from "@playwright/test";

const designSlugs = [
  "rayan-lama",
  "yousef-maryam",
  "ahmed-abeer",
  "ahmed-abeer-luxury",
  "adam-sarah",
  "omar-lina",
  "english-collection",
  "mahmoud-sara",
  "ahmed-sara",
  "omar-nada",
  "yousef-maryam-wax-seal",
  "amr-jana-pass",
  "burgundy-monogram-pass",
  "mohammed-jana-pass",
  "mohammed-rahaf-pass",
  "ahmed-sara-pass",
  "ahmed-noura-pass",
];
/** Real, published invitations: no local website, their old demo URLs redirect to the original. */
const publishedSlugs = ["ahmed-abeer", "ahmed-abeer-luxury"];
const invitationSlugs = [
  ...designSlugs.filter((s) => !s.endsWith("-pass") && s !== "english-collection" && !publishedSlugs.includes(s)),
  // Garden Arch template invitation with no catalog card.
  "khaled-layla",
];
const passSlugs = designSlugs.filter((s) => s.endsWith("-pass"));

const routes = (["ar", "en"] as const).flatMap((l) => [
  `/${l}`,
  `/${l}/designs`,
  `/${l}/passes`,
  ...designSlugs.map((s) => `/${l}/designs/${s}`),
  ...invitationSlugs.map((s) => `/${l}/invitations/${s}`),
  // The approved design's own address (its /invitations/ address redirects here).
  `/${l}/demo/yousef-maryam`,
  ...passSlugs.map((s) => `/${l}/passes/${s}`),
]);

test.describe("every route", () => {
  for (const path of routes) {
    test(`${path} renders without errors`, async ({ page }) => {
      const errors: string[] = [];
      page.on("pageerror", (e) => errors.push(e.message));
      page.on("console", (m) => m.type() === "error" && errors.push(m.text()));
      const response = await page.goto(path);
      expect(response?.status()).toBe(200);
      await expect(page.locator("h1").first()).toBeVisible();
      expect(errors).toEqual([]);
    });
  }
});

test("redirects locale-less URLs to a language", async ({ page }) => {
  await page.goto("/designs/ahmed-abeer");
  await expect(page).toHaveURL(/\/(ar|en)\/designs\/ahmed-abeer$/);
});

test("unknown designs return 404", async ({ page }) => {
  const res = await page.goto("/en/designs/does-not-exist");
  expect(res?.status()).toBe(404);
  const res2 = await page.goto("/totally/unknown/path.html");
  expect(res2?.status()).toBe(404);
});

test("serves sitemap and robots", async ({ request }) => {
  const sitemap = await request.get("/sitemap.xml");
  expect(sitemap.ok()).toBe(true);
  const xml = await sitemap.text();
  expect(xml).toContain("/en/designs/ahmed-abeer");
  expect(xml).toContain('hreflang="ar"');
  expect(xml).toContain("/ar/invitations/omar-nada");
  expect(xml).toContain("/en/demo/yousef-maryam");
  expect(xml).not.toMatch(/\/invitations\/yousef-maryam</);
  expect(xml).toContain("/ar/invitations/rayan-lama");
  expect(xml).toContain("/ar/invitations/khaled-layla");
  // Each real invitation once: the second artwork's page is not listed.
  expect(xml).not.toContain("/designs/ahmed-abeer-luxury");
  expect(xml).toContain("/en/passes/burgundy-monogram-pass");
  const robots = await request.get("/robots.txt");
  expect(await robots.text()).toContain("Sitemap:");
});
