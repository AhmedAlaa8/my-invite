import type { SoftRomanticInvitation } from "@/types/garden-arch";
import { createInvitation } from "./templates";

/**
 * Invitations built on the Soft Romantic template — the default for new demo invitations.
 *
 * Each entry is only the couple's information; the template supplies the design, wording
 * and both languages. These are sample invitations: their names, dates and venues are
 * illustrative and their RSVPs stay on the visitor's device.
 */

/** The template's showcase: the demo opened from every "Soft Romantic" card. */
export const rayanLama: SoftRomanticInvitation = createInvitation({
  slug: "rayan-lama",
  couple: { ar: { first: "ريان", second: "لمى" }, en: { first: "Rayan", second: "Lama" } },
  event: { date: "2027-04-22", time: "20:00", timeZone: "Asia/Riyadh" },
  venue: {
    name: { ar: "قاعة اللؤلؤة", en: "Al Lulu'a Hall" },
    city: { ar: "الرياض، السعودية", en: "Riyadh, Saudi Arabia" },
    // Sample venue: the link only opens the city on the map, never a specific (unverified) hall.
    mapUrl: "https://www.google.com/maps/search/?api=1&query=Riyadh%2C%20Saudi%20Arabia",
    mapNote: {
      ar: "موقع تجريبي: القاعة غير حقيقية، والرابط يعرض مدينة الرياض فقط",
      en: "Sample location: the hall is fictional and the link only shows Riyadh",
    },
  },
});

export const softRomanticInvitations: SoftRomanticInvitation[] = [rayanLama];
