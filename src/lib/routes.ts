import { publishedUrlOf } from "@/data/published-invitations";
import { localizedPath } from "@/i18n/config";
import type { Design, Locale } from "@/types";

/**
 * Invitation websites served at their own address instead of /invitations/<slug>. The
 * approved Yousef & Maryam design lives at /demo/yousef-maryam; its /invitations/ address
 * redirects there, so older links keep working.
 */
const DEDICATED_INVITATION_PATHS: Readonly<Record<string, string>> = {
  "yousef-maryam": "/demo/yousef-maryam",
};

/** Path (without the locale) of a local invitation website. */
export function invitationPath(slug: string): string {
  return Object.hasOwn(DEDICATED_INVITATION_PATHS, slug) ? DEDICATED_INVITATION_PATHS[slug] : `/invitations/${slug}`;
}

export const routes = {
  home: (locale: Locale) => localizedPath(locale, "/"),
  designs: (locale: Locale) => localizedPath(locale, "/designs"),
  design: (locale: Locale, slug: string) => localizedPath(locale, `/designs/${slug}`),
  passes: (locale: Locale) => localizedPath(locale, "/passes"),
  invitation: (locale: Locale, slug: string) => localizedPath(locale, invitationPath(slug)),
  pass: (locale: Locale, slug: string) => localizedPath(locale, `/passes/${slug}`),
};

/** The full demo website for a design (collections and published invitations have none). */
export function demoRoute(locale: Locale, design: Design): string | undefined {
  if (publishedUrlOf(design.slug)) return undefined;
  if (design.type === "invitation") return routes.invitation(locale, design.slug);
  if (design.type === "pass") return routes.pass(locale, design.slug);
  return undefined;
}

/**
 * Where a design's "open" actions lead: a real invitation's own published website (new tab),
 * or the design's local demo. Collections have no destination of their own.
 */
export type DesignDestination =
  { kind: "published"; href: string; external: true } | { kind: "demo"; href: string; external: false };

export function designDestination(locale: Locale, design: Design): DesignDestination | undefined {
  const published = publishedUrlOf(design.slug);
  if (published) return { kind: "published", href: published, external: true };
  const demo = demoRoute(locale, design);
  return demo ? { kind: "demo", href: demo, external: false } : undefined;
}
