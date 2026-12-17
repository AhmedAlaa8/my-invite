import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PassSite } from "@/components/entry-passes/pass-site";
import { DemoBanner } from "@/components/invitations/demo-banner";
import { getPass, passSlugs } from "@/data/designs";
import { isLocale, locales } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { pageMetadata } from "@/lib/metadata";

export function generateStaticParams() {
  return locales.flatMap((locale) => passSlugs.map((slug) => ({ locale, slug })));
}

export async function generateMetadata({ params }: PageProps<"/[locale]/passes/[slug]">): Promise<Metadata> {
  const { locale, slug } = await params;
  const design = getPass(slug);
  if (!isLocale(locale) || !design) return {};
  const t = getDictionary(locale);
  return pageMetadata({
    locale,
    path: `/passes/${slug}`,
    title: `${design.title[locale]} — ${t.microsite.demoLabel}`,
    description: design.description[locale],
    image: design.images.og,
    imageAlt: design.alt[locale],
  });
}

export default async function PassPage({ params }: PageProps<"/[locale]/passes/[slug]">) {
  const { locale, slug } = await params;
  const design = getPass(slug);
  if (!isLocale(locale) || !design) notFound();

  return (
    <>
      <DemoBanner locale={locale} dict={getDictionary(locale)} slug={slug} status={design.event.status} />
      <PassSite design={design} />
    </>
  );
}
