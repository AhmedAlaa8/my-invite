import type { Locale } from "@/types";
import type { GardenArchInvitation } from "@/types/garden-arch";
import { FeaturesSection } from "./features-section";
import { HeroSection } from "./hero-section";
import { InvitationFooter } from "./invitation-footer";
import { InvitationNavbar } from "./navbar";
import { RsvpSection } from "./rsvp-section";
import { VenueCard } from "./venue-card";
import { gardenArchView } from "./view";
import { WeddingDetails } from "./wedding-details";

/** Palette of the approved design; components read these as --ym-*. */
export const GARDEN_ARCH_PALETTE = {
  "--ym-forest": "#102B18",
  "--ym-green": "#17351F",
  "--ym-ivory": "#F7F0E4",
  "--ym-gold": "#D6B46A",
  "--ym-beige": "#E9DDC9",
  "--ym-ink": "#20251C",
  "--ym-gold-muted": "#A78A45",
  // Muted gold deepened toward the ink so small gold text on ivory stays readable (4.5:1+).
  "--ym-gold-text": "color-mix(in oklab, #A78A45 62%, #20251C)",
} as React.CSSProperties;

/** Browser bar colour: the forest green of the top bar. */
export const GARDEN_ARCH_THEME_COLOR = "#102B18";

/**
 * The Garden Arch invitation website — the approved Yousef & Maryam design — for any couple.
 * The page language comes from the route (the root layout sets `lang` and `dir`), so the
 * same sections render Arabic RTL or English LTR. Only the navbar, countdown and RSVP form
 * are client components.
 */
export function GardenArchSite({ invitation, locale }: { invitation: GardenArchInvitation; locale: Locale }) {
  const view = gardenArchView(invitation, locale);
  const { copy, names, monogram } = view;

  return (
    <div
      style={GARDEN_ARCH_PALETTE}
      data-light-only
      className="min-h-dvh bg-(--ym-ivory) font-sans text-(--ym-ink) [color-scheme:light]"
    >
      <InvitationNavbar
        copy={copy}
        locale={locale}
        title={`${names.first} ${copy.joiner} ${names.second}`}
        monogram={monogram}
        rsvp={invitation.rsvp.enabled}
      />
      <main className="overflow-hidden bg-(--ym-ivory) bg-[radial-gradient(70%_35%_at_50%_42%,#fcf8f1,transparent)]">
        <HeroSection view={view} />
        <WeddingDetails view={view} />
        <VenueCard view={view} />
        {invitation.rsvp.enabled && <RsvpSection view={view} />}
        <FeaturesSection view={view} />
        <InvitationFooter view={view} />
      </main>
    </div>
  );
}
