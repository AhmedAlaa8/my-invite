import type { Metadata } from "next";
import type { Locale } from "@/types";
import type { TemplateInvitation, WebsiteTemplateId } from "@/types/garden-arch";
import { gardenArchCopy } from "./garden-arch/copy";
import { GARDEN_ARCH_THEME_COLOR, GardenArchSite } from "./garden-arch/garden-arch-site";
import { templateInvitationMetadata } from "./garden-arch/metadata";
import { softRomanticCopy } from "./soft-romantic/copy";
import { SOFT_ROMANTIC_THEME_COLOR, SoftRomanticSite } from "./soft-romantic/soft-romantic-site";

/** Browser bar colour of each website template. */
export const TEMPLATE_THEME_COLOR: Record<WebsiteTemplateId, string> = {
  "soft-romantic": SOFT_ROMANTIC_THEME_COLOR,
  "garden-arch": GARDEN_ARCH_THEME_COLOR,
};

/** Render an invitation with the template its config names. */
export function TemplateSite({ invitation, locale }: { invitation: TemplateInvitation; locale: Locale }) {
  switch (invitation.template) {
    case "soft-romantic":
      return <SoftRomanticSite invitation={{ ...invitation, template: "soft-romantic" }} locale={locale} />;
    case "garden-arch":
      return <GardenArchSite invitation={{ ...invitation, template: "garden-arch" }} locale={locale} />;
  }
}

export function templateMetadata(invitation: TemplateInvitation, locale: Locale): Metadata {
  const copies = invitation.template === "soft-romantic" ? softRomanticCopy : gardenArchCopy;
  return templateInvitationMetadata(invitation, locale, copies);
}
