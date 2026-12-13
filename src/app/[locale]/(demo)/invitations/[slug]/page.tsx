import type { Metadata, Viewport } from "next";
import { notFound, permanentRedirect, redirect } from "next/navigation";
import { InvitationSite } from "@/components/invitations/invitation-site";
import { TEMPLATE_THEME_COLOR, TemplateSite, templateMetadata } from "@/components/invitations/template-site";
import { getInvitationWebsite, invitationWebsiteSlugs } from "@/data/designs";
import { publishedUrlOf } from "@/data/published-invitations";
import { isLocale, locales } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { pageMetadata } from "@/lib/metadata";
import { invitationPath, routes } from "@/lib/routes";

export function generateStaticParams() {
  return locales.flatMap((locale) => invitationWebsiteSlugs.map((slug) => ({ locale, slug })));
}

export async function generateMetadata({ params }: PageProps<"/[locale]/invitations/[slug]">): Promise<Metadata> {
  const { locale, slug } = await params;
  const website = getInvitationWebsite(slug);
  if (!isLocale(locale) || !website) return {};
  if (website.kind !== "artwork") return templateMetadata(website.invitation, locale);

  const { design } = website;
  const t = getDictionary(locale);
  const [a, b] = design.invitation.couple;
  return pageMetadata({
    locale,
    path: `/invitations/${slug}`,
    title: `${design.title[locale]} — ${t.microsite.demoLabel}`,
    description: `${design.invitation.invitationLine} ${a.name} ${design.invitation.joiner} ${b.name}. ${design.description[locale]}`,
    image: design.images.og,
    imageAlt: design.alt[locale],
  });
}

export async function generateViewport({ params }: PageProps<"/[locale]/invitations/[slug]">): Promise<Viewport> {
  const { slug } = await params;
  const website = getInvitationWebsite(slug);
  if (!website || website.kind === "artwork") return {};
  // "only light": light designs; stops browsers' forced dark modes repainting them.
  return { themeColor: TEMPLATE_THEME_COLOR[website.kind], colorScheme: "only light" };
}

export default async function InvitationPage({ params }: PageProps<"/[locale]/invitations/[slug]">) {
  const { locale, slug } = await params;
  if (!isLocale(locale)) notFound();
  // Real invitations are never rebuilt locally (the proxy normally redirects before this).
  const published = publishedUrlOf(slug);
  if (published) redirect(published);

  // An invitation with its own address (the approved Yousef & Maryam design) lives there.
  if (invitationPath(slug) !== `/invitations/${slug}`) permanentRedirect(routes.invitation(locale, slug));

  const website = getInvitationWebsite(slug);
  if (!website) notFound();

  if (website.kind !== "artwork") {
    const { invitation } = website;
    // A language the couple did not publish opens their default language instead.
    if (!invitation.languages.includes(locale)) redirect(routes.invitation(invitation.languages[0], slug));
    return <TemplateSite invitation={invitation} locale={locale} />;
  }

  return (
    <InvitationSite
      design={website.design}
      back={{ href: routes.design(locale, slug), label: getDictionary(locale).microsite.backLabel }}
    />
  );
}
