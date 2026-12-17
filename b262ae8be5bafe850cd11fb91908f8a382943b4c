import { designImages } from "@/lib/images";
import type { CollectionDesign, Design, DesignCategory, InvitationDesign, PassDesign } from "@/types";
import type { TemplateInvitation, WebsiteTemplateId } from "@/types/garden-arch";
import { entryPasses } from "./entry-passes";
import { invitations } from "./invitations";
import { isPublishedInvitation } from "./published-invitations";
import { getTemplateInvitation, templateInvitations } from "./template-invitations";
import { DEFAULT_TEMPLATE_ID } from "./templates";

const collections: CollectionDesign[] = [
  {
    type: "collection",
    slug: "english-collection",
    sequence: 17,
    sourceFiles: ["17_english_invitation_designs_diptych.png"],
    title: { ar: "المجموعة الإنجليزية", en: "The English Collection" },
    description: {
      ar: "تصميمان إنجليزيان جنباً إلى جنب: آدم وسارة بالعاجي والذهبي الشمباني، وعمر ولينا بالزمردي والذهبي النباتي.",
      en: "Two English designs side by side: Adam & Sarah in ivory and champagne gold, and Omar & Lina in emerald and botanical gold.",
    },
    style: { ar: "عاجي وزمردي وذهبي", en: "Ivory, emerald & gold" },
    language: "en",
    colors: ["gold", "emerald", "beige"],
    palette: [
      { name: { ar: "عاجي", en: "Ivory" }, hex: "#FBF7EF" },
      { name: { ar: "زمردي", en: "Emerald" }, hex: "#173F35" },
      { name: { ar: "ذهبي", en: "Gold" }, hex: "#C6A36A" },
    ],
    alt: {
      ar: "دعوتا آدم وسارة وعمر ولينا الإنجليزيتان جنباً إلى جنب",
      en: "The Adam & Sarah and Omar & Lina English invitations side by side",
    },
    images: designImages("english-collection"),
    members: ["adam-sarah", "omar-lina"],
  },
];

/** Every design in the catalog, in curated ("Featured") order: the default design first. */
export const designs: Design[] = [
  ...invitations.filter((d) => d.isDefault),
  ...invitations.filter((d) => d.featured && !d.isDefault),
  ...invitations.filter((d) => !d.featured && d.language === "en"),
  ...collections,
  ...invitations.filter((d) => !d.featured && d.language === "ar"),
  ...entryPasses,
];

/**
 * Whether a design appears in public listings (gallery, homepage, sitemap, suggestions). A
 * variant — another artwork of an invitation that is already listed — keeps its own page but
 * is never listed, so each invitation appears exactly once.
 */
export function isListed(design: Design): boolean {
  return !(design.type === "invitation" && design.variantOf);
}

/** The catalog as visitors browse it: every design once, in curated order. */
export const listedDesigns = designs.filter(isListed);

const bySlug = new Map(designs.map((d) => [d.slug, d]));

export function getDesign(slug: string): Design | undefined {
  return bySlug.get(slug);
}

export function getInvitation(slug: string): InvitationDesign | undefined {
  const design = bySlug.get(slug);
  return design?.type === "invitation" ? design : undefined;
}

export function getPass(slug: string): PassDesign | undefined {
  const design = bySlug.get(slug);
  return design?.type === "pass" ? design : undefined;
}

export function categoryOf(design: Design): DesignCategory {
  return design.type === "pass" ? "entry-pass" : "wedding-invitation";
}

export function getFeaturedDesign(): InvitationDesign {
  const featured = invitations.find((d) => d.featured);
  if (!featured) throw new Error("No featured design configured");
  return featured;
}

/**
 * The default design — the demo of the default template (Soft Romantic). It is the first
 * design in the catalog, and new invitations start from its template.
 */
export function getDefaultDesign(): InvitationDesign & { website: TemplateInvitation } {
  const design = invitations.find((d) => d.isDefault);
  if (design?.website?.template !== DEFAULT_TEMPLATE_ID) {
    throw new Error(`The default design must be a ${DEFAULT_TEMPLATE_ID} website`);
  }
  if (design.kind !== "demo" || isPublishedInvitation(design.slug)) {
    throw new Error(`"${design.slug}" is a real invitation, not a demo`);
  }
  return { ...design, website: design.website };
}

/** The demo opened by "Sample invitation" links: the default design, never a real customer's invitation. */
export function getSampleDemo(): InvitationDesign {
  return getDefaultDesign();
}

/** What a local invitation website renders: a website template from its config, or a card's artwork-themed site. */
export type InvitationWebsite =
  { kind: WebsiteTemplateId; invitation: TemplateInvitation } | { kind: "artwork"; design: InvitationDesign };

export function getInvitationWebsite(slug: string): InvitationWebsite | undefined {
  if (isPublishedInvitation(slug)) return undefined;
  const design = getInvitation(slug);
  const invitation = design?.website ?? getTemplateInvitation(slug);
  if (invitation) return { kind: invitation.template, invitation };
  return design ? { kind: "artwork", design } : undefined;
}

export function getCollectionMembers(collection: CollectionDesign): InvitationDesign[] {
  return collection.members.map((slug) => {
    const member = getInvitation(slug);
    if (!member) throw new Error(`Collection ${collection.slug} references unknown design ${slug}`);
    return member;
  });
}

/**
 * Related designs: same category first, then shared colours, then same language.
 * Collections and their own members are not suggested for each other.
 */
export function getRelatedDesigns(design: Design, limit = 3): Design[] {
  const category = categoryOf(design);
  const memberSlugs = design.type === "collection" ? design.members : [];
  const score = (other: Design) =>
    (categoryOf(other) === category ? 4 : 0) +
    other.colors.filter((c) => design.colors.includes(c)).length * 2 +
    (other.language === design.language ? 1 : 0);

  return listedDesigns
    .filter((d) => d.slug !== design.slug && !memberSlugs.includes(d.slug) && d.type !== "collection")
    .map((d, index) => ({ d, s: score(d), index }))
    .sort((a, b) => b.s - a.s || a.index - b.index)
    .slice(0, limit)
    .map(({ d }) => d);
}

export const invitationSlugs = invitations.map((d) => d.slug);
/** Invitations with a local demo website; published (real) invitations live on their own sites. */
export const demoInvitationSlugs = invitationSlugs.filter((slug) => !isPublishedInvitation(slug));
/** Every local invitation website: catalog demos plus template invitations without a catalog card. */
export const invitationWebsiteSlugs = [
  ...new Set([...demoInvitationSlugs, ...templateInvitations.map((i) => i.slug)]),
].filter((slug) => !isPublishedInvitation(slug));
export const passSlugs = entryPasses.map((d) => d.slug);
export { invitations, entryPasses, collections };
