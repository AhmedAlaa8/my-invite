import type { CSSProperties } from "react";
import type { DesignTheme } from "@/types";

/**
 * A design's palette as CSS custom properties. Microsite components only ever use
 * `var(--inv-*)`, so one template renders every design in its own colours.
 * The `--field-*` variables theme the shared form controls.
 */
/** Rough perceived lightness of a #rrggbb colour (0–255). */
function lightness(hex: string): number {
  const n = parseInt(hex.replace("#", ""), 16);
  return 0.299 * ((n >> 16) & 255) + 0.587 * ((n >> 8) & 255) + 0.114 * (n & 255);
}

export function themeStyle(theme: DesignTheme): CSSProperties {
  const heroInk = theme.dark ? "#f8f1e4" : theme.ink;
  const heroMuted = theme.dark ? "rgb(248 241 228 / 0.78)" : theme.muted;
  // A solid tone of the hero for frames and fades: the middle stop of a dark hero gradient,
  // otherwise the paper colour.
  const heroStops = theme.hero.match(/#[0-9a-f]{6}/gi) ?? [];
  const heroSolid = theme.dark && heroStops.length ? heroStops[Math.floor(heroStops.length / 2)] : theme.background;
  return {
    "--inv-bg": theme.background,
    "--inv-surface": theme.surface,
    "--inv-ink": theme.ink,
    "--inv-muted": theme.muted,
    "--inv-accent": theme.accent,
    "--inv-strong": theme.accentStrong,
    "--inv-on-strong": theme.onAccent,
    "--inv-line": theme.line,
    "--inv-hero": theme.hero,
    "--inv-hero-ink": heroInk,
    "--inv-hero-muted": heroMuted,
    "--inv-hero-solid": heroSolid,
    // Names are set in the card's gold on light papers, and in ivory on dark ones.
    "--inv-name": theme.dark ? heroInk : theme.accentStrong,
    // The deep tone for the top bar, the cover arch, the RSVP card and the footer:
    // the design's dark hero tone, or a deep shade of its strong accent on light papers.
    "--inv-deep": theme.deep ?? (theme.dark ? heroSolid : `color-mix(in oklab, ${theme.accentStrong} 62%, #120c08)`),
    "--inv-on-deep": "#f8f1e4",
    "--field-bg": theme.surface,
    "--field-ink": theme.ink,
    "--field-muted": theme.muted,
    "--field-line": theme.line,
    "--field-accent": theme.accentStrong,
    backgroundColor: theme.background,
    color: theme.ink,
    // The portfolio site is dark; native controls inside a microsite follow its paper.
    colorScheme: lightness(theme.background) > 128 ? "light" : "dark",
  } as CSSProperties;
}

export const nameClass: Record<DesignTheme["nameStyle"], string> = {
  "arabic-calligraphy": "font-arabic-display font-bold leading-[1.35] text-[clamp(3.2rem,12vw,6rem)]",
  "english-script": "font-script leading-[1.1] text-[clamp(3.4rem,13vw,6.5rem)]",
  "english-classic":
    "font-display font-semibold uppercase tracking-[0.12em] leading-[1.05] text-[clamp(2.4rem,9vw,4.6rem)]",
};
