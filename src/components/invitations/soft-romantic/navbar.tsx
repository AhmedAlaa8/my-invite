"use client";

import { Heart, Menu, X } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";
import type { Locale } from "@/types";
import type { GardenArchCopy } from "@/types/garden-arch";
import { SECTIONS, useActiveSection } from "../garden-arch/navbar";

function NavLink({ id, label, active, onClick }: { id: string; label: string; active: boolean; onClick?: () => void }) {
  return (
    <a
      href={`#${id}`}
      onClick={onClick}
      aria-current={active ? "location" : undefined}
      className={cn(
        "relative inline-block py-2 text-[0.92rem] whitespace-nowrap transition-colors duration-300 hover:text-(--sr-rosewood)",
        "after:absolute after:inset-x-1 after:-bottom-0.5 after:h-px after:origin-center after:bg-(--sr-champagne) after:transition-transform after:duration-300",
        active
          ? "font-bold text-(--sr-rosewood) after:scale-x-100"
          : "text-(--sr-ink)/80 after:scale-x-0 hover:after:scale-x-60",
      )}
    >
      {label}
    </a>
  );
}

/**
 * Pearl-white glass bar: the couple's monogram in a pearl ring at the start, section links in
 * the middle and a rosewood RSVP pill at the end. On phones the links fold into a menu.
 */
export function SoftRomanticNavbar({
  copy,
  locale,
  title,
  monogram,
  rsvp,
}: {
  copy: Pick<GardenArchCopy, "nav" | "navLabel" | "navCta" | "menuOpen" | "menuClose">;
  locale: Locale;
  /** Accessible name of the monogram link, e.g. "ريان و لمى". */
  title: string;
  monogram: [string, string];
  rsvp: boolean;
}) {
  const [ids] = useState(() => SECTIONS.filter((id) => rsvp || id !== "rsvp"));
  const active = useActiveSection(ids);
  const [open, setOpen] = useState(false);

  const cta = rsvp && (
    <a
      href="#rsvp"
      onClick={() => setOpen(false)}
      className="inline-flex items-center gap-1.5 rounded-full bg-(--sr-rosewood) px-3.5 py-1.5 text-[0.8rem] font-bold text-(--sr-ivory) shadow-[0_8px_18px_-10px_rgb(90_47_59/0.9)] transition duration-300 hover:bg-(--sr-rosewood-deep) hover:shadow-[0_0_0_2px_var(--sr-champagne)] md:px-4 md:py-2 md:text-[0.85rem]"
    >
      <Heart className="size-3.5 max-[359px]:hidden" aria-hidden="true" />
      {copy.navCta}
    </a>
  );

  return (
    <header className="sticky top-0 z-50 border-b border-(--sr-champagne)/35 bg-[rgb(253_248_244/0.86)] shadow-[0_10px_30px_-24px_rgb(90_47_59/0.6)] backdrop-blur-md">
      <nav aria-label={copy.navLabel} className="mx-auto flex h-16 max-w-[72rem] items-center gap-4 px-4 md:px-8">
        <a
          href="#home"
          aria-label={title}
          className="flex size-11 shrink-0 items-center justify-center rounded-full bg-[radial-gradient(circle_at_35%_30%,#fff,var(--sr-ivory)_60%,var(--sr-blush))] shadow-[inset_0_0_0_1px_var(--sr-champagne),inset_0_0_0_4px_#fffdfb,inset_0_0_0_5px_rgb(207_174_120/0.4),0_6px_14px_-8px_rgb(90_47_59/0.6)] md:size-12"
        >
          <span
            className={cn(
              "leading-none text-(--sr-rosewood)",
              locale === "ar"
                ? "mt-1 font-[family-name:var(--font-aref-ruqaa)] text-[1.05rem]"
                : "font-[family-name:var(--font-pinyon)] text-[1.15rem]",
            )}
          >
            {monogram[0]}
            <span className="mx-1 font-sans text-[0.7em] text-(--sr-gold-text)">&amp;</span>
            {monogram[1]}
          </span>
        </a>

        <ul className="hidden flex-1 items-center justify-center gap-10 md:flex">
          {ids.map((id) => (
            <li key={id}>
              <NavLink id={id} label={copy.nav[id]} active={active === id} />
            </li>
          ))}
        </ul>

        <div className="ms-auto flex items-center gap-1.5 md:ms-0">
          {cta}
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="sr-menu"
            aria-label={open ? copy.menuClose : copy.menuOpen}
            className="-me-2 inline-flex size-10 items-center justify-center rounded-full text-(--sr-rosewood) transition-colors hover:bg-(--sr-blush) md:hidden"
          >
            {open ? <X className="size-5" aria-hidden="true" /> : <Menu className="size-5" aria-hidden="true" />}
          </button>
        </div>
      </nav>

      <div id="sr-menu" hidden={!open} className="border-t border-(--sr-champagne)/30 px-6 pt-3 pb-5 md:hidden">
        <ul className="grid gap-1 text-center">
          {ids.map((id) => (
            <li key={id}>
              <NavLink id={id} label={copy.nav[id]} active={active === id} onClick={() => setOpen(false)} />
            </li>
          ))}
        </ul>
      </div>
    </header>
  );
}
