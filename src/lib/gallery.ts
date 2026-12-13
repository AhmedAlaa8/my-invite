import type { ColorFamily, DesignCategory, DesignType, ImageAsset, Locale } from "@/types";

/** Serializable card data handed from the server to the client gallery. */
export interface GalleryItem {
  slug: string;
  type: DesignType;
  category: DesignCategory;
  language: Locale;
  /** Every language the design is available in (`language` first). */
  languages: Locale[];
  colors: ColorFamily[];
  swatches: { name: string; hex: string }[];
  title: string;
  description: string;
  style: string;
  alt: string;
  href: string;
  /**
   * `published`  — a real invitation; its CTA opens the couple's own website in a new tab.
   * `demo`       — its CTA opens the design's local demo website.
   * `collection` — no website of its own; the card only leads to the design page.
   */
  status: "published" | "demo" | "collection";
  /** Where the card's call to action leads. */
  ctaHref: string;
  thumbnail: ImageAsset;
  featured: boolean;
  /** The default design for new invitations, shown first with its own badge. */
  isDefault: boolean;
  sequence: number;
  /** `normalizeSearch`ed text in both languages, so Arabic and English queries both match. */
  searchText: string;
}

export const galleryFilters = [
  "all",
  "wedding-invitation",
  "entry-pass",
  "ar",
  "en",
  "gold",
  "beige",
  "burgundy",
  "emerald",
  "pink",
] as const;
export type GalleryFilter = (typeof galleryFilters)[number];

export const gallerySorts = ["featured", "newest"] as const;
export type GallerySort = (typeof gallerySorts)[number];

export function isGalleryFilter(value: string | null | undefined): value is GalleryFilter {
  return !!value && (galleryFilters as readonly string[]).includes(value);
}

export function isGallerySort(value: string | null | undefined): value is GallerySort {
  return !!value && (gallerySorts as readonly string[]).includes(value);
}

function matchesFilter(item: GalleryItem, filter: GalleryFilter): boolean {
  switch (filter) {
    case "all":
      return true;
    case "wedding-invitation":
    case "entry-pass":
      return item.category === filter;
    case "ar":
    case "en":
      return item.languages.includes(filter);
    default:
      return item.colors.includes(filter);
  }
}

/** "Arabic" or, for a bilingual design, "Arabic / English", in the visitor's language. */
export function languagesLabel(item: Pick<GalleryItem, "languages">, names: Record<Locale, string>): string {
  return item.languages.map((l) => names[l]).join(" / ");
}

/** Normalise Arabic letter variants and diacritics so "احمد" finds "أحمد". */
export function normalizeSearch(text: string): string {
  return text
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[ً-ٰٟـ]/g, "") // harakat, dagger alif, tatweel
    .replace(/[آأإ]/g, "ا") // آ أ إ → ا
    .replace(/ة/g, "ه") // ة → ه
    .replace(/ى/g, "ي") // ى → ي
    .replace(/[̀-ͯ]/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

export function filterGallery(
  items: GalleryItem[],
  { filter, query, sort }: { filter: GalleryFilter; query: string; sort: GallerySort },
): GalleryItem[] {
  const terms = normalizeSearch(query).split(" ").filter(Boolean);
  const result = items.filter(
    (item) => matchesFilter(item, filter) && terms.every((term) => item.searchText.includes(term)),
  );
  if (sort === "newest") {
    return [...result].sort((a, b) => b.sequence - a.sequence);
  }
  return result; // catalog order is the curated "featured" order
}
