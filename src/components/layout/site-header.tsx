import Link from "next/link";
import { ButtonLink } from "@/components/ui/button";
import { SAMPLE_INVITATION_URL } from "@/data/published-invitations";
import { LogoMark } from "@/components/ui/icons";
import type { Dictionary } from "@/i18n/get-dictionary";
import { routes } from "@/lib/routes";
import type { Locale } from "@/types";
import { LanguageSwitcher } from "./language-switcher";
import { MobileNav } from "./mobile-nav";
import { NavLinks, type NavItem } from "./nav-links";

export function navItems(locale: Locale, dict: Dictionary): NavItem[] {
  return [
    { href: routes.home(locale), label: dict.nav.home },
    {
      href: `${routes.designs(locale)}?filter=wedding-invitation`,
      label: dict.nav.invitations,
      match: routes.designs(locale),
    },
    { href: routes.passes(locale), label: dict.nav.passes, match: routes.passes(locale) },
    { href: SAMPLE_INVITATION_URL, label: dict.nav.sample, external: true },
  ];
}

export function SiteHeader({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const items = navItems(locale, dict);
  const switcher = <LanguageSwitcher locale={locale} label={dict.nav.switchTo} ariaLabel={dict.nav.switchToLabel} />;

  return (
    <header className="theme-dark sticky top-0 z-40 border-b border-gold-bright/20 bg-bg/95 backdrop-blur-xl">
      <div className="container-page flex h-16 items-center justify-between gap-4 lg:h-[4.5rem]">
        <Link
          href={routes.home(locale)}
          className="flex items-center gap-2.5 rounded-lg"
          aria-label={dict.meta.siteName}
        >
          <LogoMark />
          <span className="font-display text-[1.4rem] font-semibold tracking-tight text-gold [&:lang(ar)]:font-sans [&:lang(ar)]:tracking-normal">
            {dict.meta.siteName}
          </span>
        </Link>

        <nav aria-label={dict.nav.primary} className="hidden lg:block">
          <NavLinks items={items} className="flex items-center gap-1" itemClassName="px-3 py-2 text-[0.95rem]" />
        </nav>

        <div className="flex items-center gap-2">
          <div className="hidden sm:block">{switcher}</div>
          {/* Wrapped: `hidden` on the button itself would compete with its own `inline-flex`. */}
          <div className="hidden lg:block">
            <ButtonLink href={routes.designs(locale)} size="sm">
              {dict.nav.explore}
            </ButtonLink>
          </div>
          <MobileNav
            brand={dict.meta.siteName}
            items={items}
            cta={{ href: routes.designs(locale), label: dict.nav.explore }}
            openLabel={dict.nav.openMenu}
            closeLabel={dict.nav.closeMenu}
            title={dict.nav.primary}
          >
            <div className="sm:hidden">{switcher}</div>
          </MobileNav>
        </div>
      </div>
    </header>
  );
}
