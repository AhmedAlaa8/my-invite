/**
 * Invitations that are already live on the couple's own website.
 *
 * These are real customers, not demo templates: every card, CTA and QR for them leads to the
 * URL configured here, and no local invitation website is generated. This module has no
 * imports so the 404 page can embed it too. Change a URL here and every link and QR follows.
 */

/** Ahmed & Abeer's published invitation, opened on its RSVP section with the games enabled. */
export const AHMED_ABEER_ORIGINAL_URL = "https://ahmedalaa8.github.io/Cartoon_v1/?games=1#rsvp";

/** The "sample invitation" link in the site navigation: the same published website, opened at its start. */
export const SAMPLE_INVITATION_URL = "https://ahmedalaa8.github.io/Cartoon_v1/";

export const publishedInvitationUrls: Readonly<Record<string, string>> = {
  "ahmed-abeer": AHMED_ABEER_ORIGINAL_URL,
  // A second artwork of the same real invitation — same couple, same website.
  "ahmed-abeer-luxury": AHMED_ABEER_ORIGINAL_URL,
};

/** The original website of a real, published invitation; `undefined` for demo templates. */
export function publishedUrlOf(slug: string): string | undefined {
  return Object.hasOwn(publishedInvitationUrls, slug) ? publishedInvitationUrls[slug] : undefined;
}

export function isPublishedInvitation(slug: string): boolean {
  return publishedUrlOf(slug) !== undefined;
}
