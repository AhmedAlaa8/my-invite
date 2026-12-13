import type { DataStatus, ImageAsset, Locale, Localized } from "@/types";

/**
 * Website templates that render an invitation from its config.
 *
 * `soft-romantic` — blush, warm ivory, champagne gold and pearl florals. The default.
 * `garden-arch`   — the approved Yousef & Maryam design: a forest-green arch on ivory.
 */
export type WebsiteTemplateId = "soft-romantic" | "garden-arch";

/**
 * Configuration for one invitation website built on a template. It holds only the couple's
 * own information: every label, heading and RSVP string comes from the template's copy for
 * the page language, so a new couple is a new config object — never a copy of the page.
 */
export interface TemplateInvitation {
  template: WebsiteTemplateId;
  slug: string;
  /** `sample` labels the details "(sample)" and keeps RSVPs on the visitor's device. */
  status: DataStatus;
  /** Languages the invitation is published in; the first is its default. */
  languages: readonly Locale[];
  /** The couple's names as written in each language. */
  couple: Record<Locale, CoupleNames>;
  event: {
    /** Wall-clock date and time at the venue (YYYY-MM-DD, HH:mm). */
    date: string;
    time: string;
    /** IANA zone of the venue; the countdown runs on the venue's clock. */
    timeZone: string;
  };
  venue: {
    name: Localized;
    city: Localized;
    mapUrl: string;
    /** Shown under the map button, e.g. to say a sample link only opens the city. */
    mapNote?: Localized;
    /** Photo beside the venue details; the card shows text only without one. */
    photo?: { image: ImageAsset; alt: Localized };
  };
  countdown: { enabled: boolean };
  rsvp: { enabled: boolean };
  /** The couple's own two-line invitation text, replacing the template's wording in that language. */
  message?: Partial<Record<Locale, [string, string]>>;
  /** Share image; without one the site's default is used. */
  share?: { image: ImageAsset; alt: Localized };
}

/** An invitation on the Garden Arch template (the approved Yousef & Maryam design). */
export type GardenArchInvitation = TemplateInvitation & { template: "garden-arch" };

/** An invitation on the Soft Romantic template. */
export type SoftRomanticInvitation = TemplateInvitation & { template: "soft-romantic" };

export interface CoupleNames {
  first: string;
  second: string;
}

export type GardenArchSectionId = "home" | "details" | "venue" | "rsvp";

export type GardenArchFeatureIcon = "smartphone" | "qr" | "users" | "calendar";

export type RsvpErrorKey =
  "name_required" | "name_too_short" | "name_too_long" | "guests_range" | "attendance_required";

export interface GardenArchRsvpCopy {
  heading: string;
  intro: string;
  name: string;
  namePlaceholder: string;
  guests: string;
  attendance: string;
  yes: string;
  no: string;
  submit: string;
  submitting: string;
  demoNote: string;
  fixErrors: string;
  saveFailed: string;
  successTitle: string;
  /** `{name}` and `{guests}` are filled in. */
  successAttending: string;
  successNotAttending: string;
  again: string;
  errors: Record<RsvpErrorKey, string>;
}

/** Every string a template renders, for one language (both templates share this shape). */
export interface GardenArchCopy {
  nav: Record<GardenArchSectionId, string>;
  navLabel: string;
  navCta: string;
  menuOpen: string;
  menuClose: string;
  eyebrow: string;
  message: [string, string];
  /** Between the names in the heading, e.g. "و" or "&". */
  joiner: string;
  countdownLabel: Record<DataStatus, string>;
  countdown: { days: string; hours: string; minutes: string; seconds: string };
  countdownPassed: Record<DataStatus, string>;
  details: { heading: string; time: string; date: string; venue: string; sampleMasc: string; sampleFem: string };
  venueHeading: string;
  mapButton: string;
  rsvp: GardenArchRsvpCopy;
  featuresLabel: string;
  features: { icon: GardenArchFeatureIcon; label: string }[];
  footerThanks: string;
  meta: {
    /** `{first}` and `{second}` are filled in. */
    title: string;
    sampleSuffix: string;
    description: Record<DataStatus, string>;
  };
}
