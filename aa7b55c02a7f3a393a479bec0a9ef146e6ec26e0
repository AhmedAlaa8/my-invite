import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Gallery } from "@/components/gallery/gallery";
import { SectionHeading } from "@/components/ui/primitives";
import { entryPasses } from "@/data/designs";
import { isLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import type { GalleryFilter } from "@/lib/gallery";
import { galleryLabels, toGalleryItem } from "@/lib/gallery-items";
import { pageMetadata } from "@/lib/metadata";

/** Colour filters that actually have passes, so no chip leads to an empty grid. */
const PASS_FILTERS: GalleryFilter[] = [
  "all",
  ...(["gold", "beige", "burgundy", "emerald", "pink"] as const).filter((c) =>
    entryPasses.some((p) => p.colors.includes(c)),
  ),
];

export async function generateMetadata({ params }: PageProps<"/[locale]/passes">): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const dict = getDictionary(locale);
  return pageMetadata({
    locale,
    path: "/passes",
    title: dict.meta.passesTitle,
    description: dict.meta.passesDescription,
    image: entryPasses[0].images.og,
  });
}

export default async function PassesPage({ params }: PageProps<"/[locale]/passes">) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const dict = getDictionary(locale);
  const labels = galleryLabels(dict);

  return (
    <div className="container-page pt-12 pb-8 sm:pt-16">
      <SectionHeading
        as="h1"
        eyebrow={dict.labels.categories["entry-pass"]}
        title={dict.meta.passesTitle}
        body={dict.gallery.passesIntro}
      />
      <div className="mt-10">
        <Gallery
          items={entryPasses.map((d) => toGalleryItem(d, locale))}
          labels={{ ...labels, filters: { ...labels.filters, all: dict.home.passesTitle } }}
          filters={PASS_FILTERS}
        />
      </div>
    </div>
  );
}
