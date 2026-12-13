import { createHash } from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { imageManifest } from "@/data/image-manifest.generated";
import {
  designs,
  entryPasses,
  getDefaultDesign,
  getDesign,
  getFeaturedDesign,
  getInvitation,
  invitations,
} from "@/data/designs";
import { isRealDate, parsePrintedWeekday, weekdayOf } from "@/lib/event-time";
import type { EventDetails } from "@/types";

const BRIEF_QR_URL = "https://ahmedalaa8.github.io/Cartoon_v1/?games=1#rsvp";
const publicDir = path.resolve(__dirname, "../../public");

/** Every design file in the supplied bundle (17 also yields Adam & Sarah). */
const SUPPLIED = [
  "01_invitation_beige_raised_florals.png",
  "03_invitation_burgundy_calligraphy.png",
  "04_invitation_burgundy_gold_frame.png",
  "05_entry_pass_blush_pearl_florals.png",
  "06_invitation_blush_arch_florals.png",
  "07_invitation_arch_flowers_candles.png",
  "08_invitation_emerald_gold_lilies.png",
  "09_invitation_cream_wax_seal.png",
  "11_entry_pass_botanical.png",
  "13_entry_pass_arabic_variant.png",
  "14_invitation_ahmed_abeer_luxury_qr.png",
  "16_invitation_ahmed_abeer_final_original_design.png",
  "17_english_invitation_designs_diptych.png",
  "Screenshot 2026-12-12 235314.png",
  "Screenshot 2026-12-12 235832.png",
  "yousef-maryam-phone.png",
];

const withEvents = [...invitations, ...entryPasses];

describe("design catalog", () => {
  it("uses every supplied image, and only supplied images", () => {
    const used = new Set(designs.flatMap((d) => d.sourceFiles));
    expect([...used].sort()).toEqual([...SUPPLIED].sort());
  });

  it("gives every design a unique slug and existing image files", () => {
    expect(new Set(designs.map((d) => d.slug)).size).toBe(designs.length);
    for (const d of designs) {
      for (const img of [d.images.original, d.images.thumbnail, d.images.og]) {
        expect(fs.existsSync(path.join(publicDir, img.src)), img.src).toBe(true);
        expect(img.width).toBeGreaterThan(0);
      }
      expect(imageManifest[d.slug]).toBeDefined();
    }
  });

  it("serves byte-identical originals (artwork is never re-encoded)", () => {
    for (const d of designs) {
      const file = fs.readFileSync(path.join(publicDir, d.images.original.src));
      const hash = createHash("sha256").update(file).digest("hex");
      expect(hash).toBe(imageManifest[d.slug].sha256);
    }
  });

  it("puts the Soft Romantic demo first, as the default", () => {
    expect(getDefaultDesign().slug).toBe("rayan-lama");
    expect(getDefaultDesign().website.template).toBe("soft-romantic");
    expect(getFeaturedDesign().slug).toBe("rayan-lama");
    expect(designs[0].slug).toBe("rayan-lama");
    expect(invitations.filter((d) => d.isDefault)).toHaveLength(1);
  });

  it("keeps the Wax Seal card as an optional classic design, no longer the default", () => {
    const waxSeal = getInvitation("yousef-maryam-wax-seal");
    expect(waxSeal?.sourceFiles).toEqual(["09_invitation_cream_wax_seal.png"]);
    expect(waxSeal?.isDefault).toBeFalsy();
    expect(waxSeal?.featured).toBeFalsy();
    expect(waxSeal?.website).toBeUndefined();
  });

  it("still features the approved design and Ahmed & Abeer, right after the default", () => {
    expect(getDesign("ahmed-abeer")?.featured).toBe(true);
    expect(designs.slice(1, 3).map((d) => d.slug)).toEqual(["yousef-maryam", "ahmed-abeer"]);
  });

  it("states every invitation's kind explicitly", () => {
    for (const d of invitations) expect(["published", "demo"], d.slug).toContain(d.kind);
  });

  it("keeps both English concepts as separate designs", () => {
    for (const slug of ["adam-sarah", "omar-lina"]) {
      const d = getInvitation(slug);
      expect(d?.language).toBe("en");
      expect(d?.event.status).toBe("sample");
    }
  });
});

describe("QR codes", () => {
  it("describes verified QRs by what they actually encode", () => {
    for (const d of withEvents.filter((x) => x.qr?.kind === "verified")) {
      expect(d.qr?.destination).toBe(imageManifest[d.slug].qr?.decoded);
      expect(d.images.qr).toBeDefined();
    }
  });

  it("links the couple's RSVP page with the exact URL from the brief", () => {
    expect(getInvitation("ahmed-abeer")?.invitation.rsvp.liveUrl).toBe(BRIEF_QR_URL);
    expect(getInvitation("ahmed-abeer-luxury")?.qr?.destination).toBe(BRIEF_QR_URL);
  });

  it("never gives a decorative QR a destination", () => {
    for (const d of withEvents.filter((x) => x.qr?.kind === "decorative")) {
      expect(d.qr?.destination).toBeUndefined();
      expect(d.images.qr).toBeUndefined();
    }
  });
});

describe("event data honesty", () => {
  const events: [string, EventDetails][] = withEvents.map((d) => [d.slug, d.event]);

  it.each(events)("%s: a configured date is real and matches the printed weekday", (_slug, event) => {
    if (!event.date) return;
    expect(isRealDate(event.date)).toBe(true);
    if (event.weekdayPrinted) {
      expect(parsePrintedWeekday(event.weekdayPrinted)).toBe(weekdayOf(event.date));
    }
  });

  it.each(events)("%s: a printed Arabic date left unconfigured is explained", (_slug, event) => {
    if (event.date || !event.datePrinted || !/\d/.test(event.datePrinted)) return;
    expect(event.dateNote?.ar).toBeTruthy();
    expect(event.dateNote?.en).toBeTruthy();
  });

  it("only confirmed events carry map links, and only real customers are confirmed", () => {
    for (const [slug, event] of events) {
      if (event.venue?.mapsUrl) expect(event.status, slug).toBe("confirmed");
      if (event.status === "confirmed") expect(slug.startsWith("ahmed-abeer")).toBe(true);
    }
  });

  it("does not show an unconfirmed time for Ahmed & Abeer", () => {
    const event = getInvitation("ahmed-abeer")!.event;
    expect(event.timeConfirmed).toBe(false);
    expect(event.times ?? []).toHaveLength(0);
  });

  it("never invents pass IDs", () => {
    for (const p of entryPasses) expect(p.pass.passId).toBeUndefined();
  });

  it("resolves collections to real designs", () => {
    const collection = getDesign("english-collection");
    expect(collection?.type).toBe("collection");
  });
});
