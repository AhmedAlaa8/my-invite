import { GARDEN_ARCH_ASSETS } from "@/components/invitations/garden-arch/assets";
import type { GardenArchInvitation } from "@/types/garden-arch";
import { createInvitation } from "./templates";

/**
 * Invitations built on the Garden Arch template (the approved Yousef & Maryam design).
 *
 * Soft Romantic is the default for new invitations, so every entry here names its template
 * explicitly: these keep the approved design whatever the default becomes.
 *
 * Each entry is only the couple's information; the template supplies the design, wording
 * and both languages. All of these are sample invitations: their names, dates and venues
 * are illustrative and their RSVPs stay on the visitor's device.
 */

/** A sample hall photo, labelled as such, for sample invitations. */
const sampleVenuePhoto = {
  image: GARDEN_ARCH_ASSETS.sampleVenue,
  alt: {
    ar: "قاعة أفراح تجريبية بأقواس بيضاء مضاءة وحديقة ليلية",
    en: "A sample wedding hall with lit white arches and a night garden",
  },
};

/** The approved design itself: the template's showcase and the site's default invitation. */
export const yousefMaryam: GardenArchInvitation = createInvitation({
  template: "garden-arch",
  slug: "yousef-maryam",
  couple: { ar: { first: "يوسف", second: "مريم" }, en: { first: "Yousef", second: "Maryam" } },
  event: { date: "2027-06-25", time: "19:00", timeZone: "Africa/Cairo" },
  venue: {
    name: { ar: "قاعة رويا", en: "Roya Hall" },
    city: { ar: "القاهرة، مصر", en: "Cairo, Egypt" },
    // Sample venue: the link only opens the city on the map, never a specific (unverified) hall.
    mapUrl: "https://www.google.com/maps/search/?api=1&query=Cairo%2C%20Egypt",
    mapNote: {
      ar: "موقع تجريبي: القاعة غير حقيقية، والرابط يعرض مدينة القاهرة فقط",
      en: "Sample location: the hall is fictional and the link only shows Cairo",
    },
    photo: sampleVenuePhoto,
  },
  share: {
    image: GARDEN_ARCH_ASSETS.yousefMaryamShare,
    alt: {
      ar: "دعوة زفاف تجريبية ليوسف ومريم: قوس أخضر داكن بين أعمدة كريمية وزهور الياسمين والفوانيس الذهبية",
      en: "Sample wedding invitation for Yousef & Maryam: a deep green arch between cream columns, jasmine and gold lanterns",
    },
  },
});

/** The same template for another couple — nothing but the details changes. */
export const khaledLayla: GardenArchInvitation = createInvitation({
  template: "garden-arch",
  slug: "khaled-layla",
  couple: { ar: { first: "خالد", second: "ليلى" }, en: { first: "Khaled", second: "Layla" } },
  event: { date: "2027-10-14", time: "20:30", timeZone: "Asia/Riyadh" },
  venue: {
    name: { ar: "قاعة الياسمين", en: "Al Yasmin Hall" },
    city: { ar: "الرياض، السعودية", en: "Riyadh, Saudi Arabia" },
    mapUrl: "https://www.google.com/maps/search/?api=1&query=Riyadh%2C%20Saudi%20Arabia",
    mapNote: {
      ar: "موقع تجريبي: القاعة غير حقيقية، والرابط يعرض مدينة الرياض فقط",
      en: "Sample location: the hall is fictional and the link only shows Riyadh",
    },
    photo: sampleVenuePhoto,
  },
});

export const gardenArchInvitations: GardenArchInvitation[] = [yousefMaryam, khaledLayla];
