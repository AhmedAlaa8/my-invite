import type { Metadata } from "next";
import { defaultLocale, localizedPath, locales } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { withBasePath } from "@/lib/base-path";
import type { ImageAsset, Locale } from "@/types";

/**
 * Public origin used for canonical URLs, Open Graph, sitemap and robots. Only the origin is kept:
 * the base path (`/my-invite`) is added by `withBasePath`/`absoluteUrl`, so it is never doubled.
 */
export const siteUrl = new URL(new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000").origin);

/** `/ar/designs` → `https://host/my-invite/ar/designs/` (pages get the trailing slash the static export uses). */
export function absoluteUrl(path: string): string {
  let pathname = withBasePath(path);
  const last = pathname.split("/").pop() ?? "";
  if (!pathname.endsWith("/") && !last.includes(".")) pathname += "/";
  return new URL(pathname, siteUrl).toString();
}

const OG_LOCALE: Record<Locale, string> = { ar: "ar_SA", en: "en_US" };

export const SITE_OG_IMAGE: ImageAsset = { src: withBasePath("/images/og/site.jpg"), width: 1200, height: 630 };

interface PageMetadataInput {
  locale: Locale;
  /** Path without the locale prefix, e.g. "/designs/ahmed-abeer". */
  path: string;
  title: string;
  description: string;
  image?: ImageAsset;
  imageAlt?: string;
  /** Use the title verbatim instead of the "%s · <site name>" template. */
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
  const url = withBasePath(localizedPath(locale, path));
  const languages = Object.fromEntries(locales.map((l) => [l, withBasePath(localizedPath(l, path))]));
  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: {
      canonical: url,
      languages: { ...languages, "x-default": withBasePath(localizedPath(defaultLocale, path)) },
    },
    openGraph: {
      type: "website",
      siteName: getDictionary(locale).meta.siteName,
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
