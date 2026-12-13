import type { Localized } from "@/types";
import type { TemplateInvitation, WebsiteTemplateId } from "@/types/garden-arch";

/**
 * Invitation templates and the default for new invitations.
 *
 * `soft-romantic` — blush, warm ivory, champagne gold and pearl florals, in Arabic (RTL) and
 *                   English (LTR). The default for every new demo invitation.
 * `garden-arch`   — the approved Yousef & Maryam design: a forest-green arch on ivory. Kept
 *                   as its own template; invitations made on it keep it.
 * `artwork`       — the classic sites themed from a printed card's artwork (e.g. the Wax Seal
 *                   card). Kept for the designs that use it.
 *
 * Templates are designs, not invitations: a template's card previews it through one of its
 * sample invitations (`showcase`), never through a real customer's invitation.
 */
export type InvitationTemplateId = WebsiteTemplateId | "artwork";

export const DEFAULT_TEMPLATE_ID = "soft-romantic" satisfies WebsiteTemplateId;

export interface InvitationTemplate {
  id: InvitationTemplateId;
  kind: "template";
  title: Localized;
  description: Localized;
  /** Slug of the sample invitation that previews the template (its image and demo website). */
  showcase: string;
}

export const invitationTemplates: InvitationTemplate[] = [
  {
    id: "soft-romantic",
    kind: "template",
    title: { ar: "الرومانسية الناعمة", en: "Soft Romantic" },
    description: {
      ar: "وردي ناعم وعاجي دافئ وذهبي شمباني، بزهور مطرّزة باللؤلؤ وخلفية ساتان، مع عد تنازلي وتأكيد حضور بالعربية والإنجليزية.",
      en: "Soft blush, warm ivory and champagne gold, with pearl-embroidered florals on satin, a countdown and RSVP — in Arabic and English.",
    },
    showcase: "rayan-lama",
  },
  {
    id: "garden-arch",
    kind: "template",
    title: { ar: "قوس الحديقة", en: "Garden Arch" },
    description: {
      ar: "قوس معماري بالأخضر الداكن بين الياسمين والفوانيس، بعد تنازلي أنيق وتأكيد حضور فاخر، بالعربية والإنجليزية.",
      en: "A deep green architectural arch among jasmine and lanterns, with an elegant countdown and a premium RSVP — in Arabic and English.",
    },
    showcase: "khaled-layla",
  },
  {
    id: "artwork",
    kind: "template",
    title: { ar: "البطاقة الكلاسيكية", en: "Classic card" },
    description: {
      ar: "موقع دعوة بألوان البطاقة المطبوعة نفسها، مثل الكتان البيج والزنابق العاجية البارزة أو الختم الشمعي.",
      en: "An invitation website in the colours of its own printed card, such as beige linen with raised lilies, or the Wax Seal.",
    },
    // Previewed through Mahmoud & Sara: the Wax Seal card prints the Yousef & Maryam names,
    // which the homepage shows only once, with the real work.
    showcase: "mahmoud-sara",
  },
];

export function getTemplate(id: InvitationTemplateId): InvitationTemplate {
  const template = invitationTemplates.find((t) => t.id === id);
  if (!template) throw new Error(`Template "${id}" is not registered`);
  return template;
}

export function getDefaultTemplate(): InvitationTemplate {
  return getTemplate(DEFAULT_TEMPLATE_ID);
}

/** What a new invitation needs; everything else has a template default. */
export type NewInvitation = Pick<TemplateInvitation, "slug" | "couple" | "event" | "venue"> &
  Partial<Pick<TemplateInvitation, "status" | "languages" | "countdown" | "rsvp" | "message" | "share">>;

/**
 * Start a new invitation. It uses the default template (Soft Romantic) unless another is
 * chosen explicitly. New invitations are samples until a couple confirms their details, are
 * published in Arabic first and English second, and include the countdown and RSVP sections.
 */
export function createInvitation<T extends WebsiteTemplateId = typeof DEFAULT_TEMPLATE_ID>(
  input: NewInvitation & { template?: T },
): TemplateInvitation & { template: T } {
  return {
    status: "sample",
    languages: ["ar", "en"],
    countdown: { enabled: true },
    rsvp: { enabled: true },
    ...input,
    template: input.template ?? (DEFAULT_TEMPLATE_ID as T),
  };
}
