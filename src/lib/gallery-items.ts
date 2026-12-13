import "server-only";
import type { GalleryLabels } from "@/components/gallery/gallery";
import { categoryOf } from "@/data/designs";
import ar from "@/i18n/dictionaries/ar";
import en, { type Dictionary } from "@/i18n/dictionaries/en";
import type { Design, Locale } from "@/types";
import { normalizeSearch, type GalleryItem } from "./gallery";
import { designDestination, routes } from "./routes";

/** Status badge and CTA strings every design card needs. */
export function cardStatusLabels(dict: Dictionary) {
  const { realAvailable, liveDemo, openOriginal, previewDemo, newTab, defaultDesign } = dict.labels;
  return { realAvailable, liveDemo, openOriginal, previewDemo, newTab, defaultDesign };
}

/** All strings the client gallery needs, picked from the dictionary. */
export function galleryLabels(dict: Dictionary): GalleryLabels {
  return {
    ...dict.gallery,
    ...cardStatusLabels(dict),
    categories: dict.labels.categories,
    collection: dict.labels.collection,
    languages: dict.labels.languages,
    preview: dict.labels.preview,
    featured: dict.labels.featured,
  };
}

/** Build the serializable gallery card for one design in the given UI language. */
export function toGalleryItem(design: Design, locale: Locale): GalleryItem {
  const category = categoryOf(design);
  const href = routes.design(locale, design.slug);
  const destination = designDestination(locale, design);
  const languages = design.languages ?? [design.language];
  const searchable = [
    design.title.ar,
    design.title.en,
    design.style.ar,
    design.style.en,
    design.description.ar,
    design.description.en,
    ar.labels.categories[category],
    en.labels.categories[category],
    ...languages.flatMap((l) => [ar.labels.languages[l], en.labels.languages[l]]),
    ...(design.type === "invitation" && design.isDefault ? [ar.labels.defaultDesign, en.labels.defaultDesign] : []),
    ...design.colors.flatMap((c) => [ar.labels.colors[c], en.labels.colors[c], c]),
    ...design.palette.flatMap((p) => [p.name.ar, p.name.en]),
  ];

  return {
    slug: design.slug,
    type: design.type,
    category,
    language: design.language,
    languages,
    colors: design.colors,
    swatches: design.palette.map((p) => ({ name: p.name[locale], hex: p.hex })),
    title: design.title[locale],
    description: design.description[locale],
    style: design.style[locale],
    alt: design.alt[locale],
    href,
    status: destination?.kind ?? "collection",
    ctaHref: destination?.href ?? href,
    thumbnail: design.images.thumbnail,
    featured: !!design.featured,
    isDefault: design.type === "invitation" && !!design.isDefault,
    sequence: design.sequence,
    searchText: normalizeSearch(searchable.join(" ")),
  };
}
