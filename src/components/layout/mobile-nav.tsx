"use client";

import { Menu, X } from "lucide-react";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { buttonStyles } from "@/components/ui/button";
import { LogoMark } from "@/components/ui/icons";
import { cn } from "@/lib/utils";
import { NavLinks, type NavItem } from "./nav-links";

/**
 * Mobile menu built on the native <dialog>: modal focus trapping, Escape to close and
 * an inert background come from the platform instead of custom code.
 */
export function MobileNav({
  brand,
  items,
  cta,
  openLabel,
  closeLabel,
  title,
  children,
}: {
  items: NavItem[];
  /** The site name shown at the top of the open menu. */
  brand: string;
  cta: { href: string; label: string };
  openLabel: string;
  closeLabel: string;
  title: string;
  children?: React.ReactNode;
}) {
  const dialog = useRef<HTMLDialogElement>(null);

  const close = () => dialog.current?.close();

  useEffect(() => {
    const el = dialog.current;
    if (!el) return;
    // Clicking the backdrop (the dialog element itself) closes the menu.
    const onClick = (event: MouseEvent) => {
      if (event.target === el) el.close();
    };
    el.addEventListener("click", onClick);
    return () => el.removeEventListener("click", onClick);
  }, []);

  return (
    <>
      <button
        type="button"
        onClick={() => dialog.current?.showModal()}
        aria-label={openLabel}
        aria-haspopup="dialog"
        className="inline-flex size-11 items-center justify-center rounded-full text-ink ring-1 ring-line hover:bg-ink/5 lg:hidden"
      >
        <Menu aria-hidden className="size-5" />
      </button>

      <dialog
        ref={dialog}
        aria-label={title}
        className={cn(
          "m-0 ms-auto h-dvh max-h-none w-[min(22rem,88vw)] max-w-none bg-bg-soft p-0 text-ink shadow-lift",
          "backdrop:bg-black/60 backdrop:backdrop-blur-sm",
          "open:animate-[fade_0.2s_ease-out]",
        )}
      >
        <div className="flex h-full flex-col p-5">
          <div className="flex items-center justify-between">
            <span className="flex items-center gap-2.5">
              <LogoMark />
              <span className="font-display text-xl font-semibold [&:lang(ar)]:font-sans">{brand}</span>
            </span>
            <button
              type="button"
              onClick={close}
              aria-label={closeLabel}
              className="inline-flex size-11 items-center justify-center rounded-full ring-1 ring-line hover:bg-ink/5"
            >
              <X aria-hidden className="size-5" />
            </button>
          </div>

          <nav aria-label={title} className="mt-8 flex-1">
            <NavLinks items={items} onNavigate={close} className="space-y-1" itemClassName="w-full px-3 py-3 text-lg" />
          </nav>

          <div className="space-y-3 border-t border-white/10 pt-5">
            {children}
            <Link href={cta.href} onClick={close} className={cn(buttonStyles({ size: "lg" }), "w-full")}>
              {cta.label}
            </Link>
          </div>
        </div>
      </dialog>
    </>
  );
}
