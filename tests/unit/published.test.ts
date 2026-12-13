import jsQR from "jsqr";
import sharp from "sharp";
import { describe, expect, it } from "vitest";
import {
  demoInvitationSlugs,
  getDefaultDesign,
  getDesign,
  getInvitationWebsite,
  getSampleDemo,
  invitations,
  invitationWebsiteSlugs,
  listedDesigns,
} from "@/data/designs";
import { gardenArchInvitations } from "@/data/garden-arch-invitations";
import { templateInvitations } from "@/data/template-invitations";
import { DEFAULT_TEMPLATE_ID, createInvitation, getDefaultTemplate, invitationTemplates } from "@/data/templates";
import { AHMED_ABEER_ORIGINAL_URL, isPublishedInvitation } from "@/data/published-invitations";
import { toGalleryItem } from "@/lib/gallery-items";
import { qrSvgPath } from "@/lib/qr";
import { designDestination } from "@/lib/routes";

const ORIGINAL = "https://ahmedalaa8.github.io/Cartoon_v1/?games=1#rsvp";

/** Rasterise the generated QR exactly as the page draws it, then scan it. */
async function scan(value: string): Promise<string | undefined> {
  const { size, path } = qrSvgPath(value);
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${size} ${size}" width="${size * 8}" height="${size * 8}" shape-rendering="crispEdges"><rect width="${size}" height="${size}" fill="#fff"/><path d="${path}" fill="#000"/></svg>`;
  const { data, info } = await sharp(Buffer.from(svg)).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  return jsQR(new Uint8ClampedArray(data), info.width, info.height)?.data;
}

describe("Ahmed & Abeer — real published invitation", () => {
  it("is configured with the exact original URL", () => {
    expect(AHMED_ABEER_ORIGINAL_URL).toBe(ORIGINAL);
  });

  it("generates a QR that scans to the exact URL, query and hash included", async () => {
    expect(await scan(AHMED_ABEER_ORIGINAL_URL)).toBe(ORIGINAL);
  });

  it.each(["ahmed-abeer", "ahmed-abeer-luxury"])("%s opens the original website, never a local demo", (slug) => {
    const design = getDesign(slug)!;
    for (const locale of ["ar", "en"] as const) {
      expect(designDestination(locale, design)).toEqual({ kind: "published", href: ORIGINAL, external: true });
      const card = toGalleryItem(design, locale);
      expect(card.status).toBe("published");
      expect(card.ctaHref).toBe(ORIGINAL);
    }
    expect(demoInvitationSlugs).not.toContain(slug);
    expect(invitationWebsiteSlugs).not.toContain(slug);
    expect(getInvitationWebsite(slug)).toBeUndefined();
  });

  it("is classified as published, never as a demo or template", () => {
    for (const slug of ["ahmed-abeer", "ahmed-abeer-luxury"]) {
      expect(getDesign(slug)).toMatchObject({ type: "invitation", kind: "published" });
    }
    // The explicit kind and the published-URL registry always agree.
    for (const d of invitations) expect(d.kind === "published", d.slug).toBe(isPublishedInvitation(d.slug));
    for (const t of invitationTemplates) expect(t.showcase).not.toMatch(/ahmed-abeer/);
  });

  it("is listed exactly once: the canonical record, with the second artwork as an unlisted variant", () => {
    const listed = listedDesigns.filter((d) => JSON.stringify(d.title).includes("عبير"));
    expect(listed.map((d) => d.slug)).toEqual(["ahmed-abeer"]);
    expect(getDesign("ahmed-abeer-luxury")).toMatchObject({ variantOf: "ahmed-abeer" });
    // The variant is kept (its verified QR artwork and its page), not deleted.
    expect(getDesign("ahmed-abeer-luxury")?.images.qr).toBeDefined();
  });

  it("is not a template or the default design", () => {
    expect(getDefaultDesign().slug).not.toMatch(/ahmed-abeer/);
    for (const slug of ["ahmed-abeer", "ahmed-abeer-luxury"]) {
      expect(getDesign(slug)?.type === "invitation" && getDesign(slug)).toMatchObject({
        event: { status: "confirmed" },
      });
      expect(templateInvitations.map((i) => i.slug)).not.toContain(slug);
    }
  });
});

describe("demo invitations", () => {
  it.each([
    ["rayan-lama", "ar", "/invitations/rayan-lama"],
    ["yousef-maryam", "ar", "/demo/yousef-maryam"],
    ["yousef-maryam-wax-seal", "ar", "/invitations/yousef-maryam-wax-seal"],
    ["adam-sarah", "en", "/invitations/adam-sarah"],
    ["omar-lina", "en", "/invitations/omar-lina"],
  ] as const)("%s opens its own %s demo at %s", (slug, language, path) => {
    const design = getDesign(slug)!;
    expect(design.language).toBe(language);
    expect(isPublishedInvitation(slug)).toBe(false);
    expect(design.type === "invitation" && design.kind).toBe("demo");
    for (const locale of ["ar", "en"] as const) {
      const href = `/${locale}${path}`;
      expect(designDestination(locale, design)).toEqual({ kind: "demo", href, external: false });
      const card = toGalleryItem(design, locale);
      expect(card.status).toBe("demo");
      expect(card.ctaHref).toBe(href);
    }
  });

  it("never carries Ahmed & Abeer's real details", () => {
    for (const d of invitations.filter((x) => !isPublishedInvitation(x.slug))) {
      const content = JSON.stringify(d);
      expect(content, d.slug).not.toContain("Cartoon_v1");
      expect(content, d.slug).not.toContain("عبير");
      expect(content, d.slug).not.toContain("Abeer");
      expect(content, d.slug).not.toContain("Eventa");
      expect(d.event.status, d.slug).toBe("sample");
    }
  });

  it("links 'sample invitation' to the default design, not a real customer", () => {
    expect(getSampleDemo().slug).toBe("rayan-lama");
    expect(isPublishedInvitation(getSampleDemo().slug)).toBe(false);
  });
});

describe("template invitations", () => {
  it("makes Soft Romantic the default template, showcased by the default design", () => {
    expect(DEFAULT_TEMPLATE_ID).toBe("soft-romantic");
    expect(getDefaultTemplate().showcase).toBe(getDefaultDesign().slug);
    expect(getDefaultDesign().website.template).toBe("soft-romantic");
    expect(invitationTemplates.every((t) => t.kind === "template")).toBe(true);
  });

  it("keeps the approved Yousef & Maryam design on its own Garden Arch template", () => {
    expect(gardenArchInvitations.map((i) => i.slug)).toContain("yousef-maryam");
    expect(getDesign("yousef-maryam")).toMatchObject({ website: { template: "garden-arch" } });
    expect(getDesign("yousef-maryam")).not.toMatchObject({ isDefault: true });
  });

  it("starts new invitations on Soft Romantic unless another template is chosen", () => {
    const base = {
      slug: "new-couple",
      couple: { ar: { first: "أ", second: "ب" }, en: { first: "A", second: "B" } },
      event: { date: "2028-01-06", time: "20:00", timeZone: "Asia/Riyadh" },
      venue: { name: { ar: "قاعة", en: "Hall" }, city: { ar: "جدة", en: "Jeddah" }, mapUrl: "https://example.com" },
    };
    expect(createInvitation(base).template).toBe("soft-romantic");
    expect(createInvitation({ ...base, template: "garden-arch" }).template).toBe("garden-arch");
  });

  it("renders each invitation with its own template, and the Wax Seal card with its artwork site", () => {
    expect(getInvitationWebsite("rayan-lama")).toMatchObject({ kind: "soft-romantic" });
    expect(getInvitationWebsite("yousef-maryam")).toMatchObject({ kind: "garden-arch" });
    expect(getInvitationWebsite("yousef-maryam-wax-seal")).toMatchObject({ kind: "artwork" });
    expect(getInvitationWebsite("khaled-layla")).toMatchObject({ kind: "garden-arch" });
    expect(invitationWebsiteSlugs).toEqual(expect.arrayContaining(["rayan-lama", "yousef-maryam", "khaled-layla"]));
  });

  it.each(templateInvitations.map((i) => [i.slug, i] as const))("%s is a well-formed sample", (slug, invitation) => {
    expect(isPublishedInvitation(slug)).toBe(false);
    expect(invitation.languages.length).toBeGreaterThan(0);
    for (const locale of invitation.languages) {
      expect(invitation.couple[locale].first, locale).not.toBe("");
      expect(invitation.couple[locale].second, locale).not.toBe("");
    }
    expect(invitation.event.date).toMatch(/^\d{4}-\d{2}-\d{2}$/);
    expect(invitation.event.time).toMatch(/^\d{2}:\d{2}$/);
    // RSVPs on this template stay on the visitor's device, so only samples may collect them.
    if (invitation.rsvp.enabled) expect(invitation.status).toBe("sample");
    const content = JSON.stringify(invitation);
    for (const real of ["Cartoon_v1", "عبير", "Abeer", "Eventa"]) expect(content).not.toContain(real);
  });
});
