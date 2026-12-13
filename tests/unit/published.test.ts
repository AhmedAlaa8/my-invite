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
} from "@/data/designs";
import { gardenArchInvitations } from "@/data/garden-arch-invitations";
import { DEFAULT_TEMPLATE_ID, getDefaultTemplate } from "@/data/templates";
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

  it("is not a template or the default design", () => {
    expect(getDefaultDesign().slug).not.toMatch(/ahmed-abeer/);
    for (const slug of ["ahmed-abeer", "ahmed-abeer-luxury"]) {
      expect(getDesign(slug)?.type === "invitation" && getDesign(slug)).toMatchObject({
        event: { status: "confirmed" },
      });
      expect(gardenArchInvitations.map((i) => i.slug)).not.toContain(slug);
    }
  });
});

describe("demo invitations", () => {
  it.each([
    ["yousef-maryam", "ar"],
    ["yousef-maryam-wax-seal", "ar"],
    ["adam-sarah", "en"],
    ["omar-lina", "en"],
  ] as const)("%s opens its own %s demo", (slug, language) => {
    const design = getDesign(slug)!;
    expect(design.language).toBe(language);
    expect(isPublishedInvitation(slug)).toBe(false);
    for (const locale of ["ar", "en"] as const) {
      const href = `/${locale}/invitations/${slug}`;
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
    expect(getSampleDemo().slug).toBe("yousef-maryam");
    expect(isPublishedInvitation(getSampleDemo().slug)).toBe(false);
  });
});

describe("Garden Arch template invitations", () => {
  it("is the default template, showcased by the default design", () => {
    expect(DEFAULT_TEMPLATE_ID).toBe("garden-arch");
    expect(getDefaultTemplate().showcase).toBe(getDefaultDesign().slug);
  });

  it("renders yousef-maryam with the Garden Arch template and the Wax Seal card with its artwork site", () => {
    expect(getInvitationWebsite("yousef-maryam")).toMatchObject({ kind: "garden-arch" });
    expect(getInvitationWebsite("yousef-maryam-wax-seal")).toMatchObject({ kind: "artwork" });
    expect(getInvitationWebsite("khaled-layla")).toMatchObject({ kind: "garden-arch" });
    expect(invitationWebsiteSlugs).toEqual(expect.arrayContaining(["yousef-maryam", "khaled-layla"]));
  });

  it.each(gardenArchInvitations.map((i) => [i.slug, i] as const))("%s is a well-formed sample", (slug, invitation) => {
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
