import { expect, test } from "@playwright/test";

test.describe("language & direction", () => {
  test("Arabic is RTL and English is LTR", async ({ page }) => {
    await page.goto("/ar");
    await expect(page.locator("html")).toHaveAttribute("dir", "rtl");
    await expect(page.locator("html")).toHaveAttribute("lang", "ar");
    await page.goto("/en");
    await expect(page.locator("html")).toHaveAttribute("dir", "ltr");
  });

  test("switching language keeps the current page", async ({ page }) => {
    await page.goto("/ar/designs/omar-nada");
    await page.getByRole("link", { name: "التبديل إلى الإنجليزية" }).click();
    await expect(page).toHaveURL(/\/en\/designs\/omar-nada$/);
    await expect(page.locator("html")).toHaveAttribute("dir", "ltr");
  });

  test("an English design stays LTR inside the Arabic site", async ({ page }) => {
    await page.goto("/ar/invitations/adam-sarah");
    await expect(page.locator("html")).toHaveAttribute("dir", "rtl");
    await expect(page.locator('div[lang="en"][dir="ltr"]').first()).toBeVisible();
    await expect(page.getByRole("heading", { level: 1 })).toContainText("Adam & Sarah");
  });
});

test.describe("gallery", () => {
  test("filters, searches and keeps the state in the URL", async ({ page }) => {
    await page.goto("/en/designs");
    await expect(page.getByRole("article")).toHaveCount(16);

    await page.getByRole("button", { name: "Burgundy" }).click();
    await expect(page).toHaveURL(/filter=burgundy/);
    const burgundy = await page.getByRole("article").count();
    expect(burgundy).toBeGreaterThan(0);
    expect(burgundy).toBeLessThan(16);

    await page.getByRole("button", { name: "All Designs" }).click();
    await page.getByRole("searchbox").fill("lina");
    await expect(page.getByRole("article")).toHaveCount(2); // Omar & Lina + the English collection
    await page.getByRole("searchbox").fill("qqqq");
    await expect(page.getByRole("heading", { name: "No designs match" })).toBeVisible();
  });

  test("opens a design page from a card", async ({ page }) => {
    await page.goto("/en/designs");
    await page.getByRole("link", { name: "Omar & Lina" }).first().click();
    await expect(page).toHaveURL(/\/en\/designs\/omar-lina$/);
    await expect(page.getByRole("heading", { level: 1 })).toHaveText("Omar & Lina");
  });

  test("loads thumbnails, not full artwork, in the grid", async ({ page }) => {
    await page.goto("/en/designs");
    const first = page.getByRole("article").first().locator("img");
    await expect(first).toHaveJSProperty("complete", true);
    expect(await first.evaluate((img: HTMLImageElement) => img.naturalWidth)).toBeGreaterThan(0);
    expect(decodeURIComponent((await first.getAttribute("src")) ?? "")).toContain("/images/thumbnails/");
  });
});

test.describe("design page", () => {
  test("shows the device preview of the demo", async ({ page }) => {
    await page.goto("/en/designs/yousef-maryam");
    await page.getByRole("button", { name: "Load live preview" }).click();
    const frame = page.frameLocator("iframe");
    await expect(frame.getByRole("heading", { level: 1 })).toBeVisible();
    await page.getByRole("button", { name: "Desktop" }).click();
    await expect(page.locator("iframe")).toHaveAttribute("width", "1280");
  });
});

const ORIGINAL = "https://ahmedalaa8.github.io/Cartoon_v1/?games=1#rsvp";

test.describe("Ahmed & Abeer — real published invitation", () => {
  for (const slug of ["ahmed-abeer", "ahmed-abeer-luxury"]) {
    test(`${slug}: every CTA and the QR open the original website in a new tab`, async ({ page }) => {
      await page.goto(`/ar/designs/${slug}`);
      await expect(page.getByText("دعوة حقيقية متاحة").first()).toBeVisible();
      const open = page.getByRole("link", { name: /^فتح الدعوة الأصلية/ }).first();
      await expect(open).toHaveAttribute("href", ORIGINAL);
      await expect(open).toHaveAttribute("target", "_blank");
      const qr = page.getByRole("img", { name: /رمز QR يفتح الدعوة الأصلية/ });
      await expect(qr).toBeVisible();
      await expect(page.locator("a", { has: qr })).toHaveAttribute("href", ORIGINAL);
      // No local demo: no device preview, no link to /invitations/<slug>.
      await expect(page.getByRole("button", { name: "تحميل المعاينة الحية" })).toHaveCount(0);
      await expect(page.locator(`a[href$="/ar/invitations/${slug}"], a[href$="/en/invitations/${slug}"]`)).toHaveCount(
        0,
      );
    });

    test(`${slug}: the old local demo URL redirects to the original website`, async ({ request }) => {
      for (const path of [`/ar/invitations/${slug}`, `/en/invitations/${slug}`, `/invitations/${slug}`]) {
        const response = await request.get(path, { maxRedirects: 0 });
        expect(response.status(), path).toBe(307);
        expect(response.headers().location, path).toBe(ORIGINAL);
      }
    });
  }

  test("gallery: real invitation and demo cards lead to the right places", async ({ page }) => {
    await page.goto("/en/designs");
    const main = page.locator("main");
    for (const name of [/^Ahmed & Abeer \(opens in a new tab\)$/, /Open original invitation/]) {
      const real = main.getByRole("link", { name }).first();
      await expect(real).toHaveAttribute("href", ORIGINAL);
      await expect(real).toHaveAttribute("target", "_blank");
    }
    // Clicking the card opens the original website in a new tab.
    const [popup] = await Promise.all([
      page.waitForEvent("popup"),
      main
        .getByRole("link", { name: /^Ahmed & Abeer \(opens/ })
        .first()
        .click({ noWaitAfter: true }),
    ]);
    await popup.waitForURL(/ahmedalaa8\.github\.io\/Cartoon_v1\/\?games=1#rsvp$/, { waitUntil: "commit" });
    await popup.close();
    for (const path of [
      "/invitations/rayan-lama",
      "/demo/yousef-maryam",
      "/invitations/yousef-maryam-wax-seal",
      "/invitations/adam-sarah",
      "/invitations/omar-lina",
    ]) {
      await expect(main.locator(`a[href="/en${path}"]`)).toHaveText(/Preview demo/);
    }
    // One gallery card for the real couple.
    await expect(main.getByRole("heading", { name: /Ahmed & Abeer/ })).toHaveCount(1);
  });

  test("the header's sample invitation is a demo, not a real customer", async ({ page }) => {
    await page.goto("/en");
    await page.getByRole("link", { name: "Sample invitation" }).first().click();
    await expect(page).toHaveURL(/\/en\/invitations\/rayan-lama$/);
  });
});

test.describe("invitation demo", () => {
  for (const path of [
    "/invitations/rayan-lama",
    "/demo/yousef-maryam",
    "/invitations/khaled-layla",
    "/invitations/yousef-maryam-wax-seal",
    "/invitations/adam-sarah",
    "/invitations/omar-lina",
  ]) {
    test(`${path} demo never shows Ahmed & Abeer's real details`, async ({ page }) => {
      await page.goto(`/en${path}`);
      await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
      const text = await page.locator("main").innerText();
      for (const real of ["Eventa", "عبير", "Abeer", "Cartoon_v1"]) expect(text).not.toContain(real);
      await expect(page.locator('a[href*="Cartoon_v1"]')).toHaveCount(0);
    });
  }

  test("sample designs label decorative QRs and invalid dates honestly", async ({ page }) => {
    await page.goto("/en/invitations/ahmed-sara");
    await expect(page.getByText(/للزينة فقط/)).toBeVisible();
    await expect(page.getByRole("timer")).toHaveCount(0);
    await expect(page.getByText("(تجريبي)").first()).toBeVisible();
  });

  test("RSVP validates, then reports demo mode honestly", async ({ page }) => {
    await page.goto("/en/invitations/omar-lina");
    await page.getByRole("button", { name: "Send confirmation" }).click();
    await expect(page.getByText("Please enter your name.")).toBeVisible();
    await expect(page.getByLabel(/Full name/)).toBeFocused();

    await page.getByLabel(/Full name/).fill("Test Guest");
    await page.getByLabel("Yes, I'll attend").check({ force: true });
    await page.getByLabel(/Number of guests/).selectOption("2");
    await page.getByRole("button", { name: "Send confirmation" }).click();
    await expect(page.getByRole("heading", { name: "Response checked — demo only" })).toBeVisible();
  });
});

test.describe("default design (Soft Romantic)", () => {
  test("is first in the gallery and opens its demo", async ({ page }) => {
    await page.goto("/ar/designs");
    const first = page.getByRole("article").first();
    await expect(first).toContainText("التصميم الافتراضي");
    await expect(first).toContainText("الرومانسية الناعمة");
    await first.getByRole("link", { name: /معاينة/ }).click();
    await expect(page).toHaveURL(/\/ar\/invitations\/rayan-lama$/);
    await expect(page.getByRole("heading", { level: 1 })).toHaveText("ريان و لمى");
  });

  test("works in Arabic RTL and English LTR: countdown, navigation, venue and RSVP", async ({ page }) => {
    await page.goto("/ar/invitations/rayan-lama");
    await expect(page.locator("html")).toHaveAttribute("dir", "rtl");
    await expect(page.getByRole("timer")).toBeVisible();
    await expect(page.getByRole("timer")).toContainText(/\d\d/);
    await page.getByRole("navigation").getByRole("link", { name: "المكان" }).click();
    await expect(page.getByRole("heading", { name: "مكان الحفل" })).toBeInViewport();
    await expect(page.getByRole("link", { name: "عرض الموقع على الخريطة" })).toHaveAttribute(
      "href",
      /google\.com\/maps/,
    );

    await page.goto("/en/invitations/rayan-lama");
    await expect(page.locator("html")).toHaveAttribute("dir", "ltr");
    await expect(page.getByRole("heading", { level: 1 })).toHaveText("Rayan & Lama");
    const rsvp = page.locator("#rsvp");
    await rsvp.getByRole("button", { name: "Send RSVP" }).click();
    await expect(rsvp.getByText("Please enter your full name")).toBeVisible();
    await rsvp.getByLabel(/Full name/).fill("Test Guest");
    await rsvp.getByText("Joyfully attending").click();
    await rsvp.getByRole("button", { name: "Send RSVP" }).click();
    await expect(rsvp.getByText("Your sample reply is recorded")).toBeVisible();
  });

  test("its mobile menu opens, navigates and closes", async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto("/ar/invitations/rayan-lama");
    await page.getByRole("button", { name: "فتح القائمة" }).click();
    await page.locator("#sr-menu").getByRole("link", { name: "تفاصيل الزفاف" }).click();
    await expect(page.locator("#sr-menu")).toBeHidden();
    await expect(page.getByRole("heading", { name: "تفاصيل الحفل" })).toBeInViewport();
  });
});

test.describe("approved design (Garden Arch)", () => {
  test("Arabic is RTL and English is LTR, with the same design", async ({ page }) => {
    await page.goto("/ar/demo/yousef-maryam");
    await expect(page.locator("html")).toHaveAttribute("dir", "rtl");
    await expect(page.getByRole("heading", { level: 1 })).toHaveText("يوسف و مريم");
    await expect(page.getByRole("timer")).toBeVisible();
    await expect(page.getByRole("heading", { name: "تأكيد الحضور" })).toBeVisible();

    await page.goto("/en/demo/yousef-maryam");
    await expect(page.locator("html")).toHaveAttribute("dir", "ltr");
    await expect(page.getByRole("heading", { level: 1 })).toHaveText("Yousef & Maryam");
    await expect(page.getByRole("timer")).toBeVisible();
    await expect(page.getByText("Friday")).toBeVisible();
    await expect(page.getByRole("heading", { name: "Kindly RSVP" })).toBeVisible();
  });

  test("the same template renders another couple", async ({ page }) => {
    await page.goto("/en/invitations/khaled-layla");
    await expect(page.getByRole("heading", { level: 1 })).toHaveText("Khaled & Layla");
    await expect(page.getByText("Al Yasmin Hall").first()).toBeVisible();
    expect(await page.locator("main").innerText()).not.toContain("Yousef");
  });

  test("lives at /demo/yousef-maryam; the older address redirects there permanently", async ({ request }) => {
    for (const locale of ["ar", "en"]) {
      const response = await request.get(`/${locale}/invitations/yousef-maryam`, { maxRedirects: 0 });
      expect(response.status()).toBe(308);
      expect(response.headers().location).toBe(`/${locale}/demo/yousef-maryam`);
      const target = await request.get(`/${locale}/demo/yousef-maryam`, { maxRedirects: 0 });
      expect(target.status()).toBe(200);
    }
  });
});

test.describe("homepage", () => {
  test("hero calls to action lead to the approved design and the designs gallery", async ({ page }) => {
    await page.goto("/ar");
    await expect(page.getByRole("heading", { level: 1 })).toContainText("دعوتك تبدأ");
    for (const service of ["دعوات QR", "إدارة الحضور", "تقارير Excel", "تقارير PDF"]) {
      await expect(page.getByText(service).first()).toBeVisible();
    }
    await page.getByRole("link", { name: "شاهد الدعوة التفاعلية" }).click();
    await expect(page).toHaveURL(/\/ar\/demo\/yousef-maryam$/);
    await expect(page.getByRole("heading", { level: 1 })).toHaveText("يوسف و مريم");
    await page.goBack();
    await page.getByRole("link", { name: "استكشف التصميمات" }).first().click();
    await expect(page).toHaveURL(/\/ar\/designs$/);
  });

  test("shows each real project exactly once, apart from the demo templates", async ({ page }) => {
    await page.goto("/ar");
    const real = page.locator("section", { has: page.getByRole("heading", { name: "من أعمالنا الحقيقية" }) });
    const demos = page.locator("section", { has: page.getByRole("heading", { name: "اكتشف تصميماتنا" }) });
    const main = page.locator("main");

    // Ahmed & Abeer: once on the whole page, as a real invitation opening the published URL.
    await expect(main.getByRole("heading", { name: "أحمد وعبير" })).toHaveCount(1);
    await expect(real.getByText("دعوة حقيقية")).toBeVisible();
    await expect(real.getByRole("link", { name: /افتح الدعوة/ })).toHaveAttribute("href", ORIGINAL);
    await expect(real.locator('a[href*="Cartoon_v1"]')).toHaveCount(1);
    await expect(main.locator('a[href*="ahmed-abeer"]')).toHaveCount(0);
    // The "all designs" strip lists the couple once too (its second artwork is not listed);
    // its looped copy is hidden from assistive tech and the tab order.
    const strip = page.locator("section", { has: page.getByRole("heading", { name: "جميع التصاميم" }) });
    await expect(strip.locator('li:not([aria-hidden]) a[href*="Cartoon_v1"]')).toHaveCount(1);

    // Yousef & Maryam: once, as the approved design.
    await expect(main.getByRole("heading", { name: "يوسف ومريم" })).toHaveCount(1);
    await expect(real.getByText("تصميم معتمد")).toBeVisible();
    await expect(real.getByRole("link", { name: /استكشف الدعوة/ })).toHaveAttribute("href", "/ar/demo/yousef-maryam");

    // Demo templates: Soft Romantic first and default; nothing real in this section.
    const first = demos.getByRole("article").first();
    await expect(first).toContainText("الرومانسية الناعمة");
    await expect(first).toContainText("التصميم الافتراضي");
    await expect(demos.getByRole("article")).toHaveCount(3);
    expect(await demos.innerText()).not.toMatch(/عبير|يوسف/);
    await first.getByRole("link", { name: /معاينة التصميم/ }).click();
    await expect(page).toHaveURL(/\/ar\/invitations\/rayan-lama$/);
  });

  test("the real invitation card opens the original website, RSVP anchor included", async ({ page }) => {
    await page.goto("/en");
    const [popup] = await Promise.all([
      page.waitForEvent("popup"),
      page.getByRole("link", { name: /Open the invitation/ }).click({ noWaitAfter: true }),
    ]);
    await popup.waitForURL(/ahmedalaa8\.github\.io\/Cartoon_v1\/\?games=1#rsvp$/, { waitUntil: "commit" });
    await popup.close();
  });
});

test.describe("invitation cover", () => {
  test("opens straight onto the cover; the top bar jumps to the RSVP", async ({ page }) => {
    await page.goto("/ar/invitations/omar-nada");
    await expect(page.locator(".env-overlay")).toHaveCount(0);
    await expect(page.getByRole("heading", { level: 1 })).toContainText("عمر و ندى");
    await expect(page.getByRole("heading", { level: 1 })).toBeInViewport();
    await page.getByRole("link", { name: "تأكيد الحضور" }).click();
    await expect(page.getByRole("heading", { name: "تأكيد الحضور" })).toBeInViewport();
  });
});

test.describe("entry pass demo", () => {
  test("shows the pass and a clearly labelled simulation", async ({ page }) => {
    await page.goto("/en/passes/ahmed-sara-pass");
    await expect(page.getByText("سارة محمد")).toBeVisible();
    await expect(page.getByText("شخص واحد")).toBeVisible();
    await expect(page.getByText("محاكاة")).toBeVisible();
    await page.getByRole("button", { name: "ابدأ العرض التوضيحي" }).click();
    await expect(page.getByRole("status")).toContainText("في النظام الحقيقي", { timeout: 10_000 });
  });
});
