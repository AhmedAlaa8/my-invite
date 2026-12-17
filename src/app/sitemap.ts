import type { MetadataRoute } from "next";
import { invitationWebsiteSlugs, listedDesigns, passSlugs } from "@/data/designs";
import { localizedPath, locales } from "@/i18n/config";
import { absoluteUrl } from "@/lib/metadata";
import { invitationPath } from "@/lib/routes";

/** Generated once at build time for the static export. */
export const dynamic = "force-static";

/** Every listed page in both languages, each with its hreflang alternates. */
export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "/",
    "/designs",
    "/passes",
    ...listedDesigns.map((d) => `/designs/${d.slug}`),
    ...invitationWebsiteSlugs.map(invitationPath),
    ...passSlugs.map((slug) => `/passes/${slug}`),
  ];

  return paths.flatMap((path) =>
    locales.map((locale) => ({
      url: absoluteUrl(localizedPath(locale, path)),
      changeFrequency: "monthly" as const,
      priority: path === "/" ? 1 : path.startsWith("/designs/") ? 0.8 : 0.6,
      alternates: {
        languages: Object.fromEntries(locales.map((l) => [l, absoluteUrl(localizedPath(l, path))])),
      },
    })),
  );
}
