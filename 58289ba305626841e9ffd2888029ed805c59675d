import { SearchX } from "lucide-react";
import { locale as rootLocale } from "next/root-params";
import { ButtonLink } from "@/components/ui/button";
import { defaultLocale, isLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { routes } from "@/lib/routes";

/** Rendered when a page calls notFound(), e.g. an unknown design slug. */
export default async function NotFound() {
  const value = await rootLocale();
  const locale = isLocale(value) ? value : defaultLocale;
  const dict = getDictionary(locale);

  return (
    <main className="container-page flex min-h-[70dvh] flex-col items-center justify-center py-20 text-center">
      <SearchX aria-hidden className="size-12 text-gold" />
      <h1 className="mt-6 font-display text-display-sm font-semibold">{dict.system.notFoundTitle}</h1>
      <p className="mt-3 max-w-md text-muted">{dict.system.notFoundBody}</p>
      <ButtonLink href={routes.designs(locale)} className="mt-8">
        {dict.system.notFoundCta}
      </ButtonLink>
    </main>
  );
}
