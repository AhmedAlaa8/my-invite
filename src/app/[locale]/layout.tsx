import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import { directionOf, isLocale, locales } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { fontVariables } from "@/lib/fonts";
import { siteUrl } from "@/lib/metadata";
import "@/styles/globals.css";

/** No params outside `generateStaticParams`: the static export has no server to render them on demand. */
export const dynamicParams = false;

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: LayoutProps<"/[locale]">): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const dict = getDictionary(locale);
  return {
    metadataBase: siteUrl,
    title: { default: dict.meta.homeTitle, template: `%s · ${dict.meta.siteName}` },
    description: dict.meta.homeDescription,
    applicationName: dict.meta.siteName,
    formatDetection: { telephone: false, address: false, email: false },
    // The site is designed dark and microsites carry their artwork's palette; stop Dark Reader re-painting them.
    other: { "darkreader-lock": "" },
  };
}

export const viewport: Viewport = {
  themeColor: "#05070d",
  // Matches `html { color-scheme: dark }`: tells browsers the site is already dark, so their
  // automatic dark modes leave its ivory and gold alone.
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
};

export default async function LocaleLayout({ children, params }: LayoutProps<"/[locale]">) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  return (
    // suppressHydrationWarning: browser extensions (e.g. Dark Reader) add attributes to <html>.
    <html lang={locale} dir={directionOf(locale)} className={fontVariables} suppressHydrationWarning>
      <body className="min-h-dvh antialiased">{children}</body>
    </html>
  );
}
