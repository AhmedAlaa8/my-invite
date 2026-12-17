"use client";

import { Languages } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { switchLocalePath } from "@/i18n/config";
import { basePath, withBasePath } from "@/lib/base-path";
import { cn } from "@/lib/utils";
import type { Locale } from "@/types";

/** Switches language while staying on the same page (and keeping any query string). */
export function LanguageSwitcher({
  locale,
  label,
  ariaLabel,
  className,
}: {
  locale: Locale;
  label: string;
  ariaLabel: string;
  className?: string;
}) {
  const pathname = usePathname();
  const target: Locale = locale === "ar" ? "en" : "ar";

  return (
    <Link
      href={switchLocalePath(pathname, target)}
      hrefLang={target}
      lang={target}
      aria-label={ariaLabel}
      prefetch={false}
      onClick={(event) => {
        document.cookie = `locale=${target}; path=${basePath || "/"}; max-age=31536000; samesite=lax`;
        // Carry the gallery's filters across languages.
        const search = window.location.search;
        if (search) {
          event.preventDefault();
          // A full-page load bypasses next/link, so add the base path and the export's trailing slash here.
          const path = withBasePath(switchLocalePath(pathname, target));
          window.location.assign((path.endsWith("/") ? path : `${path}/`) + search);
        }
      }}
      className={cn(
        "inline-flex h-10 items-center gap-2 rounded-full px-3.5 text-sm font-medium text-ink",
        "ring-1 ring-line transition-colors hover:bg-ink/5 hover:ring-gold/50",
        className,
      )}
    >
      <Languages aria-hidden className="size-4 text-gold" />
      {label}
    </Link>
  );
}
