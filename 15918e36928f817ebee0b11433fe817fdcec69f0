import type { TemplateInvitation } from "./garden-arch";

export type Locale = "ar" | "en";
export type Direction = "rtl" | "ltr";

/** A string in both site languages (used for catalog copy, not couple content). */
export type Localized = Record<Locale, string>;

export type DesignType = "invitation" | "pass" | "collection";
export type DesignCategory = "wedding-invitation" | "entry-pass";
export type ColorFamily = "gold" | "beige" | "burgundy" | "emerald" | "pink";

/**
 * `confirmed` — supplied by the customer; safe to show as fact.
 * `sample`    — printed on demo artwork; always labelled as sample in the UI.
 */
export type DataStatus = "confirmed" | "sample";

export type DesignFeature =
  | "qr-code"
  | "rsvp"
  | "countdown"
  | "venue-map"
  | "guest-name"
  | "event-schedule"
  | "parents-names"
  | "guest-instructions"
  | "calligraphy"
  | "mobile-first";

export interface ImageAsset {
  src: string;
  width: number;
  height: number;
  blurDataURL?: string;
}

export interface DesignImages {
  original: ImageAsset;
  thumbnail: ImageAsset;
  /** 1200×630 share image composed from the untouched artwork. */
  og: ImageAsset;
  /** Lossless crop of the QR printed on the original artwork (never regenerated). */
  qr?: ImageAsset;
}

export interface PaletteSwatch {
  name: Localized;
  hex: string;
}

/** Colours a microsite inherits from its artwork. All values are CSS colours. */
export interface DesignTheme {
  background: string;
  surface: string;
  ink: string;
  muted: string;
  /** Decorative accent (ornaments, borders). */
  accent: string;
  /** Accent dark/light enough for text and buttons on `background`. */
  accentStrong: string;
  /** Text colour on top of `accentStrong`. */
  onAccent: string;
  line: string;
  /** Hero backdrop; usually a gradient built from the artwork palette. */
  hero: string;
  /** True when the background is dark, so text-on-hero is light. */
  dark?: boolean;
  /** Typographic voice for the couple's names. */
  nameStyle: "arabic-calligraphy" | "english-script" | "english-classic";
  /** Optional deep tone for the website's bar, arch, RSVP card and footer (defaults from the palette). */
  deep?: string;
}

export interface EventTime {
  label: string;
  /** As printed, e.g. "8:00 مساءً". */
  display: string;
  /** 24h wall-clock time at the venue, e.g. "20:00". */
  at?: string;
}

export interface Venue {
  name: string;
  city?: string;
  country?: string;
  address?: string;
  /** Only set when the destination has been verified with the customer. */
  mapsUrl?: string;
}

export interface EventDetails {
  status: DataStatus;
  /** Exactly as printed on the artwork. */
  datePrinted?: string;
  weekdayPrinted?: string;
  /** YYYY-MM-DD — only set when the printed date is a real, self-consistent date. */
  date?: string;
  /** Why `date` was left out even though a date is printed. Shown to visitors in sample mode. */
  dateNote?: Localized;
  times?: EventTime[];
  /** Whether `times` are confirmed by the customer (gates using a time for the countdown). */
  timeConfirmed?: boolean;
  /** IANA zone of the venue; the countdown runs on the venue's clock. */
  timeZone?: string;
  venue?: Venue;
}

export interface QrInfo {
  /**
   * `verified`   — decoded from the artwork and matches the customer-supplied URL.
   * `decorative` — sample artwork QR; not scannable or destination unknown.
   */
  kind: "verified" | "decorative";
  destination?: string;
  /** Caption printed under the QR on the artwork. */
  caption?: string;
}

export interface Person {
  name: string;
  /** e.g. "ابن خالد العتيبي". */
  lineage?: string;
}

export interface Host {
  title?: string;
  name: string;
}

export interface ScheduleItem {
  time: string;
  title: string;
  description?: string;
}

export interface InvitationContent {
  blessing?: string;
  hosts?: Host[];
  invitationLine: string;
  couple: [Person, Person];
  /** Printed after the names, e.g. "وذلك بمشيئة الله تعالى". */
  secondaryLine?: string;
  joiner: string;
  monogram?: string;
  closingLine: string;
  notes?: string[];
  story?: string;
  schedule?: ScheduleItem[];
  dressCode?: string;
  /** Optional photos; none were supplied with the current designs. */
  gallery?: ImageAsset[];
  rsvp: {
    enabled: boolean;
    /** The couple's own live RSVP page, when one exists. */
    liveUrl?: string;
  };
}

export interface PassContent {
  title: string;
  coupleNames?: string;
  couple?: [Person, Person];
  monogram?: string;
  purposeLine?: string;
  holder?: { label: string; name: string };
  guestCount?: { label: string; value: string };
  /** Only when supplied by a data source — never generated for display. */
  passId?: string;
  instructions: string[];
  blessing?: string;
  hosts?: Host[];
  closingLine?: string;
}

interface DesignBase {
  slug: string;
  /** Position in the supplied asset bundle; higher = added later ("Newest"). */
  sequence: number;
  /** Source file(s) in the supplied bundle, for traceability. */
  sourceFiles: string[];
  title: Localized;
  description: Localized;
  style: Localized;
  /** The design's own language (its printed card, or a website's default language). */
  language: Locale;
  /** Every language the design's website is published in, when more than `language`. */
  languages?: Locale[];
  colors: ColorFamily[];
  palette: PaletteSwatch[];
  featured?: boolean;
  images: DesignImages;
  alt: Localized;
}

/**
 * What an invitation is, stated explicitly rather than inferred:
 *
 * `published` — a real customer's live invitation. It is shown as real work, opens the
 *               couple's own website, and is never copied into a demo or template.
 * `demo`      — sample content on one of our designs; every detail is illustrative.
 * `template`  — a reusable design in the template registry (see `data/templates.ts`).
 */
export type InvitationKind = "published" | "demo" | "template";

export interface InvitationDesign extends DesignBase {
  type: "invitation";
  kind: Exclude<InvitationKind, "template">;
  /**
   * Another artwork of the same invitation (e.g. a second printed card). Its page stays
   * reachable, but only the design it points to is listed publicly.
   */
  variantOf?: string;
  /**
   * Set for designs built on a website template: their website renders from this config
   * (in every language it lists) instead of the artwork-themed site.
   */
  website?: TemplateInvitation;
  /** Shown first and marked as the default design for new invitations. */
  isDefault?: boolean;
  features: DesignFeature[];
  theme: DesignTheme;
  event: EventDetails;
  qr?: QrInfo;
  invitation: InvitationContent;
}

export interface PassDesign extends DesignBase {
  type: "pass";
  features: DesignFeature[];
  theme: DesignTheme;
  event: EventDetails;
  qr?: QrInfo;
  pass: PassContent;
}

export interface CollectionDesign extends DesignBase {
  type: "collection";
  members: string[];
}

export type Design = InvitationDesign | PassDesign | CollectionDesign;
