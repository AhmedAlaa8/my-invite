import type { Locale } from "@/types";
import type { GardenArchCopy } from "@/types/garden-arch";
import { gardenArchCopy } from "../garden-arch/copy";

/**
 * The Soft Romantic template's wording. Form labels, validation messages and navigation are
 * shared with the Garden Arch template (same behaviour, same strings); the voice of the
 * invitation itself is its own. Couple details never live here.
 */
export const softRomanticCopy: Record<Locale, GardenArchCopy> = {
  ar: {
    ...gardenArchCopy.ar,
    eyebrow: "بقلوبٍ يملؤها الحب",
    message: ["يسعدنا أن ندعوكم لمشاركتنا فرحتنا", "في حفل زفافنا"],
    countdownLabel: { sample: "عد تنازلي تجريبي (للعرض فقط)", confirmed: "يتبقى على فرحتنا" },
    details: { ...gardenArchCopy.ar.details, heading: "تفاصيل الحفل" },
    venueHeading: "مكان الحفل",
    rsvp: {
      ...gardenArchCopy.ar.rsvp,
      heading: "تأكيد الحضور",
      intro: "حضوركم يكمّل فرحتنا، يسعدنا تأكيدكم قبل موعد الحفل",
    },
    footerThanks: "بحضوركم تكتمل فرحتنا",
    meta: {
      ...gardenArchCopy.ar.meta,
      description: {
        sample:
          "دعوة زفاف رقمية تجريبية بتصميم وردي ناعم وعاجي وذهبي شمباني مع زهور مطرّزة باللؤلؤ: عد تنازلي، تفاصيل الحفل، موقع القاعة وتأكيد الحضور. جميع البيانات للعرض فقط.",
        confirmed: "دعوة زفاف {first} و{second}: عد تنازلي، تفاصيل الحفل، موقع القاعة وتأكيد الحضور.",
      },
    },
  },
  en: {
    ...gardenArchCopy.en,
    eyebrow: "With love & joy",
    message: ["We would be honoured by your presence", "as we celebrate our wedding day"],
    countdownLabel: { sample: "Sample countdown (for display only)", confirmed: "Until we say “I do”" },
    details: { ...gardenArchCopy.en.details, heading: "The Celebration" },
    venueHeading: "The Venue",
    rsvp: {
      ...gardenArchCopy.en.rsvp,
      heading: "Kindly RSVP",
      intro: "Your presence would complete our joy — please let us know before the day",
    },
    footerThanks: "Your presence completes our joy",
    meta: {
      ...gardenArchCopy.en.meta,
      description: {
        sample:
          "A sample digital wedding invitation in soft blush, warm ivory and champagne gold with pearl-embroidered florals: countdown, celebration details, venue map and RSVP. All details are for display only.",
        confirmed: "The wedding invitation of {first} & {second}: countdown, celebration details, venue map and RSVP.",
      },
    },
  },
};
