import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Hero } from "@/components/home/hero";
import { AvailableDesigns, CollectionStrip } from "@/components/home/sections";
import { DemoTemplates, RealWork, type DemoTemplateItem, type RealWorkItem } from "@/components/home/showcase";
import { JsonLd } from "@/components/ui/json-ld";
import { getDesign, listedDesigns } from "@/data/designs";
import { DEFAULT_TEMPLATE_ID, invitationTemplates } from "@/data/templates";
import { isLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { pageMetadata, siteUrl } from "@/lib/metadata";
import { designImages } from "@/lib/images";
import { designDestination, routes } from "@/lib/routes";
import type { Design, Locale } from "@/types";
import type { Dictionary } from "@/i18n/get-dictionary";

function pick(slug: string): Design {
  const design = getDesign(slug);
  if (!design) throw new Error(`Homepage references unknown design "${slug}"`);
  return design;
}

export async function generateMetadata({ params }: PageProps<"/[locale]">): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const dict = getDictionary(locale);
  return pageMetadata({
    locale,
    path: "/",
    title: dict.meta.homeTitle,
    description: dict.meta.homeDescription,
    absoluteTitle: true,
  });
}

/**
 * Real projects, each exactly once: the published invitation of a real couple (it opens their
 * own website — never a local copy) and the approved Yousef & Maryam design.
 */
function realWork(locale: Locale, dict: Dictionary): RealWorkItem[] {
  const real = pick("ahmed-abeer");
  const published = designDestination(locale, real);
  if (published?.kind !== "published") throw new Error("ahmed-abeer must open its published website");
  const approved = pick("yousef-maryam");
  return [
    {
      slug: real.slug,
      name: real.title[locale],
      status: "published",
      note: dict.home.realNote,
      href: published.href,
      image: real.images.thumbnail,
      alt: real.alt[locale],
    },
    {
      slug: approved.slug,
      name: approved.title[locale],
      status: "approved",
      note: dict.home.approvedNote,
      href: routes.invitation(locale, approved.slug),
      image: approved.images.thumbnail,
      alt: approved.alt[locale],
    },
  ];
}

/** The template registry as demo cards, the default template first; each previews a sample invitation. */
function demoTemplates(locale: Locale): DemoTemplateItem[] {
  return [...invitationTemplates]
    .sort((a, b) => Number(b.id === DEFAULT_TEMPLATE_ID) - Number(a.id === DEFAULT_TEMPLATE_ID))
    .map((template) => ({
      id: template.id,
      title: template.title[locale],
      description: template.description[locale],
      href: routes.invitation(locale, template.showcase),
      image: designImages(template.showcase).thumbnail,
      isDefault: template.id === DEFAULT_TEMPLATE_ID,
    }));
}

export default async function HomePage({ params }: PageProps<"/[locale]">) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const dict = getDictionary(locale);

  const organization = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "My Invite",
    url: new URL(`/${locale}`, siteUrl).toString(),
    logo: new URL("/icon.svg", siteUrl).toString(),
    description: dict.meta.homeDescription,
  };

  return (
    <>
      <JsonLd data={organization} />
      <Hero
        locale={locale}
        dict={dict}
        sides={[pick("omar-nada"), pick("ahmed-sara")]}
        defaultHref={routes.invitation(locale, "yousef-maryam")}
      />
      <RealWork dict={dict} items={realWork(locale, dict)} />
      <DemoTemplates dict={dict} items={demoTemplates(locale)} allDesignsHref={routes.designs(locale)} />
      <CollectionStrip locale={locale} dict={dict} designs={listedDesigns.filter((d) => d.type !== "collection")} />
      <AvailableDesigns
        locale={locale}
        dict={dict}
        invitation={pick("adam-sarah")}
        pass={pick("burgundy-monogram-pass")}
      />
    </>
  );
}
