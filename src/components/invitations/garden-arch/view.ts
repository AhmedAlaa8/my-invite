import type { Locale } from "@/types";
import type { CoupleNames, GardenArchCopy, GardenArchInvitation, TemplateInvitation } from "@/types/garden-arch";
import { gardenArchCopy } from "./copy";

/** One invitation resolved for one page language: what every template section reads. */
export interface TemplateView<I extends TemplateInvitation = TemplateInvitation> {
  invitation: I;
  locale: Locale;
  copy: GardenArchCopy;
  names: CoupleNames;
  /** First letter of each name, for the monogram. */
  monogram: [string, string];
  sample: boolean;
}

export type GardenArchView = TemplateView<GardenArchInvitation>;

/** Resolve an invitation with its template's copy; the couple's own message replaces the template's. */
export function templateView<I extends TemplateInvitation>(
  invitation: I,
  locale: Locale,
  copies: Record<Locale, GardenArchCopy>,
): TemplateView<I> {
  const names = invitation.couple[locale];
  const message = invitation.message?.[locale];
  return {
    invitation,
    locale,
    copy: message ? { ...copies[locale], message } : copies[locale],
    names,
    monogram: [Array.from(names.first)[0], Array.from(names.second)[0]],
    sample: invitation.status === "sample",
  };
}

export function gardenArchView(invitation: GardenArchInvitation, locale: Locale): GardenArchView {
  return templateView(invitation, locale, gardenArchCopy);
}

/**
 * Typography per language. Arabic keeps the approved Ruqaa names and Plex text; English sets
 * the names in a formal script and headings in Cormorant, at sizes that fit the same arch.
 */
export const typography: Record<Locale, { names: string; footerNames: string; eyebrow: string; heading: string }> = {
  ar: {
    names:
      "font-[family-name:var(--font-aref-ruqaa)] text-[clamp(2.7rem,12.5vw,3.3rem)] leading-[1.55] font-bold md:text-[4.25rem]",
    footerNames: "font-[family-name:var(--font-aref-ruqaa)] text-[1.9rem] md:text-[2.2rem]",
    eyebrow: "text-[1.7rem] font-normal tracking-wide md:text-[2.15rem]",
    heading: "text-[1.5rem] font-bold md:text-[1.75rem]",
  },
  en: {
    names:
      "font-[family-name:var(--font-pinyon)] text-[clamp(2.5rem,11vw,3.1rem)] leading-[1.25] font-normal text-balance md:text-[3.9rem]",
    footerNames: "font-[family-name:var(--font-pinyon)] text-[2rem] md:text-[2.3rem]",
    eyebrow: "font-display text-[1.15rem] font-semibold tracking-[0.24em] uppercase md:text-[1.35rem]",
    heading: "font-display text-[1.7rem] font-bold tracking-wide md:text-[2rem]",
  },
};
