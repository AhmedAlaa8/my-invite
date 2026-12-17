import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Gallery } from "@/components/gallery/gallery";
import { SectionHeading } from "@/components/ui/primitives";
import { listedDesigns } from "@/data/designs";
import { isLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { galleryLabels, toGalleryItem } from "@/lib/gallery-items";
import { pageMetadata } from "@/lib/metadata";

export async function generateMetadata({ params }: PageProps<"/[locale]/designs">): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const dict = getDictionary(locale);
  return pageMetadata({
    locale,
    path: "/designs",
    title: dict.meta.designsTitle,
    description: dict.meta.designsDescription,
  });
}

export default async function DesignsPage({ params }: PageProps<"/[locale]/designs">) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const dict = getDictionary(locale);

  return (
    <div className="container-page pt-12 pb-8 sm:pt-16">
      <SectionHeading as="h1" eyebrow={dict.gallery.eyebrow} title={dict.gallery.title} body={dict.gallery.intro} />
      <div className="mt-10">
        <Gallery items={listedDesigns.map((d) => toGalleryItem(d, locale))} labels={galleryLabels(dict)} />
      </div>
    </div>
  );
}
