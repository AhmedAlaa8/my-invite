import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import { GARDEN_ARCH_THEME_COLOR, GardenArchSite } from "@/components/invitations/garden-arch/garden-arch-site";
import { gardenArchMetadata } from "@/components/invitations/garden-arch/metadata";
import { yousefMaryam } from "@/data/garden-arch-invitations";
import { isLocale, locales } from "@/i18n/config";

/**
 * The approved Yousef & Maryam design (Garden Arch template) at its own address, in both
 * languages. /{locale}/invitations/yousef-maryam redirects here, so older links keep working.
 */
export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: PageProps<"/[locale]/demo/yousef-maryam">): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  return gardenArchMetadata(yousefMaryam, locale);
}

// "only light": an ivory design; stops browsers' forced dark modes repainting it brown.
export const viewport: Viewport = { themeColor: GARDEN_ARCH_THEME_COLOR, colorScheme: "only light" };

export default async function ApprovedDesignPage({ params }: PageProps<"/[locale]/demo/yousef-maryam">) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  return <GardenArchSite invitation={yousefMaryam} locale={locale} />;
}
