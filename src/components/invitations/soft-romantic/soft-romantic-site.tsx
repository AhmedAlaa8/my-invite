import type { Locale } from "@/types";
import type { SoftRomanticInvitation } from "@/types/garden-arch";
import { softRomanticView } from "./assets";
import { SoftRomanticNavbar } from "./navbar";
import { HeroSection } from "./hero-section";
import { PearlDefs } from "./ornaments";
import { DetailsSection, RsvpSection, SoftRomanticFooter, VenueSection } from "./sections";

/**
 * Palette of the Soft Romantic template; components read these as --sr-*. Text colours hold
 * at least 4.5:1 on warm ivory and on blush (rosewood ~10:1, muted ~5.7:1, gold text ~5:1).
 */
export const SOFT_ROMANTIC_PALETTE = {
  "--sr-blush": "#f3dad6",
  "--sr-blush-light": "#f9ebe8",
  "--sr-ivory": "#fbf6f0",
  "--sr-pearl": "#fffdfb",
  "--sr-champagne": "#cfae78",
  "--sr-gold-text": "#80602f",
  "--sr-rose-text": "#8e4a58",
  "--sr-rosewood": "#5a2f3b",
  "--sr-rosewood-deep": "#46242e",
  "--sr-ink": "#46282f",
  "--sr-muted": "#6f5157",
} as React.CSSProperties;

/** Browser bar colour: the pearl-white of the top bar. */
export const SOFT_ROMANTIC_THEME_COLOR = "#fdf8f4";

/**
 * The Soft Romantic invitation website for any couple: blush satin, warm ivory, champagne
 * gold and pearl florals. The page language comes from the route (the root layout sets `lang`
 * and `dir`), so the same sections render Arabic RTL or English LTR. Only the navbar,
 * countdown and RSVP form are client components.
 */
export function SoftRomanticSite({ invitation, locale }: { invitation: SoftRomanticInvitation; locale: Locale }) {
  const view = softRomanticView(invitation, locale);
  const { copy, names, monogram } = view;

  return (
    <div
      style={SOFT_ROMANTIC_PALETTE}
      data-light-only
      className="min-h-dvh bg-(--sr-ivory) font-sans text-(--sr-ink) [color-scheme:light]"
    >
      <PearlDefs />
      <SoftRomanticNavbar
        copy={copy}
        locale={locale}
        title={`${names.first} ${copy.joiner} ${names.second}`}
        monogram={monogram}
        rsvp={invitation.rsvp.enabled}
      />
      <main className="overflow-hidden">
        <HeroSection view={view} />
        <DetailsSection view={view} />
        <VenueSection view={view} />
        {invitation.rsvp.enabled && <RsvpSection view={view} />}
        <SoftRomanticFooter view={view} />
      </main>
    </div>
  );
}
