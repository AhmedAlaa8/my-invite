import Link from "next/link";
import { LogoMark } from "@/components/ui/icons";
import { format } from "@/i18n/config";
import type { Dictionary } from "@/i18n/get-dictionary";
import { routes } from "@/lib/routes";
import type { Locale } from "@/types";
import { navItems } from "./site-header";

export function SiteFooter({ locale, dict, year }: { locale: Locale; dict: Dictionary; year: number }) {
  const links = navItems(locale, dict);
  return (
    <footer className="theme-dark mt-24 border-t border-gold-bright/20 bg-bg text-muted">
      <div className="container-page grid gap-10 py-14 md:grid-cols-[1.4fr_1fr]">
        <div className="max-w-sm">
          <Link href={routes.home(locale)} className="inline-flex items-center gap-2.5 text-ink">
            <LogoMark />
            <span className="font-display text-2xl font-semibold [&:lang(ar)]:font-sans">{dict.meta.siteName}</span>
          </Link>
          <p className="mt-4 text-sm leading-relaxed">{dict.footer.tagline}</p>
        </div>
        <nav aria-label={dict.footer.explore}>
          <p className="mb-3 text-sm font-semibold text-ink">{dict.footer.explore}</p>
          <ul className="grid grid-cols-2 gap-x-6 gap-y-2.5 text-sm">
            {links.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  {...(link.external && { target: "_blank", rel: "noopener noreferrer" })}
                  className="rounded transition-colors hover:text-gold"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
      <div className="border-t border-line">
        <div className="container-page flex flex-col gap-2 py-6 text-xs text-muted/80 sm:flex-row sm:justify-between">
          <p>{format(dict.footer.rights, { year })}</p>
          <p>{dict.footer.demoNote}</p>
        </div>
      </div>
    </footer>
  );
}
