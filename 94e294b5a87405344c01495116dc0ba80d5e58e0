import type { Metadata } from "next";
import { defaultLocale, localizedPath, locales } from "@/i18n/config";
import type { ImageAsset, Locale } from "@/types";

/** Public origin used for canonical URLs, Open Graph, sitemap and robots. */
export const siteUrl = new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000");

const OG_LOCALE: Record<Locale, string> = { ar: "ar_SA", en: "en_US" };

export const SITE_OG_IMAGE: ImageAsset = { src: "/images/og/site.jpg", width: 1200, height: 630 };

interface PageMetadataInput {
  locale: Locale;
  /** Path without the locale prefix, e.g. "/designs/ahmed-abeer". */
  path: string;
  title: string;
  description: string;
  image?: ImageAsset;
  imageAlt?: string;
  /** Use the title verbatim instead of the "%s · My Invite" template. */
  absoluteTitle?: boolean;
  noIndex?: boolean;
}

/** Canonical URL, hreflang alternates, Open Graph and Twitter card for one page. */
export function pageMetadata({
  locale,
  path,
  title,
  description,
  image = SITE_OG_IMAGE,
  imageAlt,
  absoluteTitle,
  noIndex,
}: PageMetadataInput): Metadata {
  const url = localizedPath(locale, path);
  const languages = Object.fromEntries(locales.map((l) => [l, localizedPath(l, path)]));
  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: {
      canonical: url,
      languages: { ...languages, "x-default": localizedPath(defaultLocale, path) },
    },
    openGraph: {
      type: "website",
      siteName: "My Invite",
      title,
      description,
      url,
      locale: OG_LOCALE[locale],
      alternateLocale: locales.filter((l) => l !== locale).map((l) => OG_LOCALE[l]),
      images: [{ url: image.src, width: image.width, height: image.height, alt: imageAlt ?? title }],
    },
    twitter: { card: "summary_large_image", title, description, images: [image.src] },
    robots: noIndex ? { index: false, follow: true } : undefined,
  };
}
