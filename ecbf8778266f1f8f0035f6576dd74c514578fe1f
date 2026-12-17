"use client";

import { Heart, Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import type { Locale } from "@/types";
import type { GardenArchCopy, GardenArchSectionId } from "@/types/garden-arch";
import { Wreath } from "./ornaments";

export const SECTIONS: GardenArchSectionId[] = ["home", "details", "venue", "rsvp"];

/**
 * Highlight the last section whose top has passed just under the sticky bar (the venue
 * section is short, so "crossing the middle of the viewport" would skip it).
 */
export function useActiveSection(ids: GardenArchSectionId[]) {
  const [active, setActive] = useState<GardenArchSectionId>(ids[0]);
  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
      let current = ids[0];
      for (const id of ids) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= 140) current = id;
      }
      setActive(atBottom ? ids[ids.length - 1] : current);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(frame);
    };
  }, [ids]);
  return active;
}

function NavLink({ id, label, active, onClick }: { id: string; label: string; active: boolean; onClick?: () => void }) {
  return (
    <a
      href={`#${id}`}
      onClick={onClick}
      aria-current={active ? "location" : undefined}
      className={cn(
        "relative py-2 text-[0.9rem] whitespace-nowrap transition-colors duration-300 hover:text-(--ym-gold)",
        "after:absolute after:inset-x-0 after:-bottom-0.5 after:h-px after:origin-center after:bg-(--ym-gold) after:transition-transform after:duration-300",
        active ? "text-(--ym-ivory) after:scale-x-100" : "text-(--ym-ivory)/85 after:scale-x-0 hover:after:scale-x-60",
      )}
    >
      {label}
    </a>
  );
}

/**
 * Dark green bar: two links either side of a monogram that hangs below the bar in a wreath,
 * and an ivory RSVP pill. On phones the links fold into a menu. Only plain strings cross to
 * the client: the copy for the page language, the names and the monogram.
 */
export function InvitationNavbar({
  copy,
  locale,
  title,
  monogram: letters,
  rsvp,
}: {
  copy: Pick<GardenArchCopy, "nav" | "navLabel" | "navCta" | "menuOpen" | "menuClose">;
  locale: Locale;
  /** Accessible name of the monogram link, e.g. "يوسف و مريم". */
  title: string;
  monogram: [string, string];
  /** Whether the invitation has an RSVP section to link to. */
  rsvp: boolean;
}) {
  const [ids] = useState(() => SECTIONS.filter((id) => rsvp || id !== "rsvp"));
  const nav = ids.map((id) => ({ id, label: copy.nav[id] }));
  const active = useActiveSection(ids);
  const [open, setOpen] = useState(false);
  const half = Math.ceil(nav.length / 2);

  const monogram = (
    <a
      href="#home"
      aria-label={title}
      className="absolute top-0 left-1/2 z-10 flex h-[4.9rem] w-[4.9rem] -translate-x-1/2 items-center justify-center rounded-b-full bg-(--ym-forest) shadow-[0_8px_14px_-8px_rgb(0_0_0/0.6)] md:h-[5.9rem] md:w-[5.9rem]"
    >
      <Wreath className="absolute inset-1 text-(--ym-gold) md:inset-1.5" />
      <span
        className={cn(
          "relative mt-0.5 leading-none text-(--ym-gold)",
          locale === "ar"
            ? "font-[family-name:var(--font-aref-ruqaa)] text-lg md:text-xl"
            : "font-[family-name:var(--font-pinyon)] text-xl md:text-2xl",
        )}
      >
        {letters[0]} <span className="font-sans text-[0.8em] text-(--ym-ivory)">&amp;</span> {letters[1]}
      </span>
    </a>
  );

  const cta = rsvp && (
    <a
      href="#rsvp"
      onClick={() => setOpen(false)}
      className="inline-flex items-center gap-1.5 rounded-full bg-(--ym-beige) px-3 py-1.5 text-[0.75rem] font-bold text-(--ym-ink) shadow-sm transition duration-300 hover:bg-(--ym-ivory) hover:shadow-[0_0_0_1px_var(--ym-gold)] min-[360px]:px-3.5 min-[360px]:text-[0.8rem] md:px-4 md:py-2 md:text-[0.85rem]"
    >
      <Heart className="size-3.5 max-[359px]:hidden" aria-hidden="true" />
      {copy.navCta}
    </a>
  );

  return (
    <header className="sticky top-0 z-50 bg-(--ym-forest) shadow-[0_1px_0_rgb(214_180_106/0.18)]">
      <nav
        aria-label={copy.navLabel}
        className="relative mx-auto flex h-14 max-w-[64rem] items-center px-4 md:h-16 md:px-[5.5rem]"
      >
        {/* Desktop: links | monogram | links + pill */}
        <ul className="hidden flex-1 items-center justify-center gap-12 md:flex">
          {nav.slice(0, half).map((item) => (
            <li key={item.id}>
              <NavLink id={item.id} label={item.label} active={active === item.id} />
            </li>
          ))}
        </ul>
        <div className="hidden w-32 md:block" />
        <div className="hidden flex-1 items-center justify-between md:flex">
          <ul className="flex flex-1 items-center justify-center gap-12">
            {nav.slice(half).map((item) => (
              <li key={item.id}>
                <NavLink id={item.id} label={item.label} active={active === item.id} />
              </li>
            ))}
          </ul>
          {cta}
        </div>

        {/* Phone: menu | monogram | pill */}
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls="ym-menu"
          aria-label={open ? copy.menuClose : copy.menuOpen}
          className="-ms-2 inline-flex size-10 items-center justify-center rounded-full text-(--ym-ivory) transition-colors hover:text-(--ym-gold) md:hidden"
        >
          {open ? <X className="size-5" aria-hidden="true" /> : <Menu className="size-5" aria-hidden="true" />}
        </button>
        <div className="ms-auto md:hidden">{cta}</div>

        {monogram}
      </nav>

      <div
        id="ym-menu"
        hidden={!open}
        className="border-t border-(--ym-gold)/20 bg-(--ym-forest) px-6 pt-10 pb-5 md:hidden"
      >
        <ul className="grid gap-1 text-center">
          {nav.map((item) => (
            <li key={item.id}>
              <NavLink id={item.id} label={item.label} active={active === item.id} onClick={() => setOpen(false)} />
            </li>
          ))}
        </ul>
      </div>
    </header>
  );
}
