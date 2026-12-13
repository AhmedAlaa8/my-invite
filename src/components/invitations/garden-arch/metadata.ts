import type { Metadata } from "next";
import { format } from "@/i18n/config";
import { pageMetadata } from "@/lib/metadata";
import { invitationPath } from "@/lib/routes";
import type { Locale } from "@/types";
import type { GardenArchCopy, GardenArchInvitation, TemplateInvitation } from "@/types/garden-arch";
import { gardenArchCopy } from "./copy";

/** Title, description, canonical/hreflang and share card of a template invitation page. */
export function templateInvitationMetadata(
  invitation: TemplateInvitation,
  locale: Locale,
  copies: Record<Locale, GardenArchCopy>,
): Metadata {
  const { meta } = copies[locale];
  const names = invitation.couple[locale];
  const sample = invitation.status === "sample";
  const title = format(meta.title, { ...names }) + (sample ? meta.sampleSuffix : "");
  return pageMetadata({
    locale,
    path: invitationPath(invitation.slug),
    title,
    description: format(meta.description[invitation.status], { ...names }),
    image: invitation.share?.image,
    imageAlt: invitation.share?.alt[locale],
    absoluteTitle: true,
  });
}

export function gardenArchMetadata(invitation: GardenArchInvitation, locale: Locale): Metadata {
  return templateInvitationMetadata(invitation, locale, gardenArchCopy);
}
