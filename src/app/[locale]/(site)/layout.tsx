import { notFound } from "next/navigation";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { isLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";

/** Evaluated once, when the static export is built. */
function buildYear() {
  return new Date().getFullYear();
}

export default async function SiteLayout({ children, params }: LayoutProps<"/[locale]">) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const dict = getDictionary(locale);

  return (
    <>
      <a
        href="#main"
        className="fixed start-3 top-3 z-50 -translate-y-24 rounded-full bg-gold px-4 py-2 text-sm text-bg transition-transform focus:translate-y-0"
      >
        {dict.nav.skip}
      </a>
      <SiteHeader locale={locale} dict={dict} />
      <main id="main" tabIndex={-1} className="outline-none">
        {children}
      </main>
      <SiteFooter locale={locale} dict={dict} year={buildYear()} />
    </>
  );
}
