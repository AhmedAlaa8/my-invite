import { expect, test } from "@playwright/test";

const pages = [
  "/ar",
  "/en",
  "/ar/designs",
  "/en/designs/english-collection",
  "/ar/designs/ahmed-abeer",
  "/ar/demo/yousef-maryam",
  "/en/demo/yousef-maryam",
  "/ar/invitations/rayan-lama",
  "/en/invitations/rayan-lama",
  "/en/invitations/khaled-layla",
  "/en/invitations/omar-lina",
  "/ar/passes/mohammed-rahaf-pass",
  "/en/passes/ahmed-sara-pass",
];

const widths = [320, 360, 414, 768, 1024, 1440, 1920];

test.describe("no horizontal overflow", () => {
  for (const path of pages) {
    test(path, async ({ page }) => {
      for (const width of widths) {
        await page.setViewportSize({ width, height: 900 });
        await page.goto(path);
        const overflow = await page.evaluate(
          () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
        );
        expect(overflow, `${path} at ${width}px`).toBeLessThanOrEqual(0);
      }
    });
  }
});

test("mobile menu is an accessible dialog", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/en");
  await page.getByRole("button", { name: "Open menu" }).click();
  const dialog = page.getByRole("dialog");
  await expect(dialog).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(dialog).toBeHidden();
});

test("touch targets on mobile are at least 40px tall", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/ar/invitations/omar-nada");
  for (const name of ["إرسال التأكيد"]) {
    const box = await page.getByRole("button", { name }).boundingBox();
    expect(box?.height).toBeGreaterThanOrEqual(40);
  }
});
