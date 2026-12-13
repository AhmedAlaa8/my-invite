import { BadgeCheck, Sparkles } from "lucide-react";
import Link from "next/link";
import { BackArrow } from "@/components/ui/icons";
import { directionOf } from "@/i18n/config";
import type { Dictionary } from "@/i18n/get-dictionary";
import { routes } from "@/lib/routes";
import type { DataStatus, Locale } from "@/types";

/**
 * Slim bar above every demo microsite, in the *visitor's* language (the microsite below
 * is in the design's language). It marks the page as a portfolio demo and links back.
 */
export function DemoBanner({
  locale,
  dict,
  slug,
  status,
}: {
  locale: Locale;
  dict: Dictionary;
  slug: string;
  status: DataStatus;
}) {
  const Icon = status === "confirmed" ? BadgeCheck : Sparkles;
  return (
    <div
      lang={locale}
      dir={directionOf(locale)}
      className="sticky top-0 z-40 bg-[#0d0a08]/92 text-[#f4ede1] backdrop-blur"
    >
      <div className="mx-auto flex h-11 max-w-6xl items-center justify-between gap-3 px-4 text-sm">
        <Link
          href={routes.design(locale, slug)}
          className="inline-flex shrink-0 items-center gap-2 rounded-full py-1 pe-2 font-display text-base font-semibold whitespace-nowrap"
        >
          <BackArrow />
          {/* Visible text leads the accessible name; the context is for screen readers. */}
          <span dir="ltr">{dict.microsite.back}</span>
          <span className="sr-only"> — {dict.microsite.backLabel}</span>
        </Link>
        <p className="flex min-w-0 items-center gap-2 text-xs text-[#d9cfbf] sm:text-sm">
          <Icon aria-hidden className="size-4 shrink-0 text-[#c9a86a]" />
          <span className="truncate">
            <span className="font-medium text-[#f4ede1]">{dict.microsite.demoLabel}</span>
            {" · "}
            {status === "confirmed" ? dict.microsite.demoConfirmed : dict.microsite.demoSample}
          </span>
        </p>
      </div>
    </div>
  );
}
