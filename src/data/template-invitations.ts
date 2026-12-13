import type { TemplateInvitation } from "@/types/garden-arch";
import { gardenArchInvitations } from "./garden-arch-invitations";
import { softRomanticInvitations } from "./soft-romantic-invitations";

/** Every invitation website rendered from a template config, whichever template it uses. */
export const templateInvitations: TemplateInvitation[] = [...softRomanticInvitations, ...gardenArchInvitations];

const bySlug = new Map(templateInvitations.map((i) => [i.slug, i]));

export function getTemplateInvitation(slug: string): TemplateInvitation | undefined {
  return bySlug.get(slug);
}
