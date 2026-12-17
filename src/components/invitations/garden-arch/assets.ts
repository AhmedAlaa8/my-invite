/**
 * Artwork of the Garden Arch template, cut from the owner's approved reference design by
 * scripts/prepare-garden-arch-assets.mjs. Everything else in the template is drawn in HTML/CSS.
 */
import { withBasePath } from "@/lib/base-path";

const BASE = withBasePath("/images/templates/garden-arch");

export const GARDEN_ARCH_ASSETS = {
  gardenLeft: `${BASE}/garden-left.webp`,
  gardenRight: `${BASE}/garden-right.webp`,
  floralRsvpStart: `${BASE}/floral-rsvp-start.webp`,
  floralRsvpEnd: `${BASE}/floral-rsvp-end.webp`,
  floralVenue: `${BASE}/floral-venue.webp`,
  /** A sample hall for sample invitations; real invitations supply their own venue photo or none. */
  sampleVenue: { src: `${BASE}/venue.webp`, width: 434, height: 166 },
  /** Share image of the approved Yousef & Maryam design. */
  yousefMaryamShare: { src: `${BASE}/og.jpg`, width: 1200, height: 630 },
} as const;
