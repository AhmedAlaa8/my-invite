import { withBasePath } from "@/lib/base-path";
import type { Locale } from "@/types";
import type { SoftRomanticInvitation } from "@/types/garden-arch";
import { templateView, type TemplateView } from "../garden-arch/view";
import { softRomanticCopy } from "./copy";

/**
 * Floral artwork of the Soft Romantic template: pearl-embroidered blossoms cut from the
 * studio's blush & pearl design by scripts/prepare-soft-romantic-assets.mjs, with feathered
 * edges. Both grow from a corner: the bouquet from its top-left, the sprig from its bottom-right.
 */
const BASE = withBasePath("/images/templates/soft-romantic");

export const SOFT_ROMANTIC_ASSETS = {
  bouquet: { src: `${BASE}/bouquet-corner.webp`, width: 600, height: 360 },
  sprig: { src: `${BASE}/sprig-corner.webp`, width: 243, height: 212 },
} as const;

export type SoftRomanticView = TemplateView<SoftRomanticInvitation>;

export function softRomanticView(invitation: SoftRomanticInvitation, locale: Locale): SoftRomanticView {
  return templateView(invitation, locale, softRomanticCopy);
}

/** Calligraphic names (Ruqaa in Arabic, a formal script in English) and display headings. */
export const typography: Record<Locale, { names: string; footerNames: string; heading: string; eyebrow: string }> = {
  ar: {
    names:
      "font-[family-name:var(--font-aref-ruqaa)] text-[clamp(2.9rem,13vw,3.6rem)] leading-[1.5] font-bold md:text-[4.6rem]",
    footerNames: "font-[family-name:var(--font-aref-ruqaa)] text-[2rem] leading-[1.6] md:text-[2.4rem]",
    heading: "font-display text-[1.75rem] leading-snug font-bold md:text-[2.1rem]",
    eyebrow: "text-[1.05rem] font-bold md:text-[1.15rem]",
  },
  en: {
    names:
      "font-[family-name:var(--font-pinyon)] text-[clamp(2.8rem,12vw,3.4rem)] leading-[1.25] font-normal text-balance md:text-[4.4rem]",
    footerNames: "font-[family-name:var(--font-pinyon)] text-[2.2rem] md:text-[2.6rem]",
    heading: "font-display text-[2rem] leading-tight font-bold tracking-wide md:text-[2.4rem]",
    eyebrow: "font-display text-[0.95rem] font-semibold tracking-[0.28em] uppercase md:text-[1.05rem]",
  },
};
