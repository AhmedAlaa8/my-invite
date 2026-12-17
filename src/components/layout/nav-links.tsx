"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

export interface NavItem {
  href: string;
  label: string;
  /** Pathname prefix that marks this item as the current page. */
  match?: string;
  /** Another website: opens in a new tab. */
  external?: boolean;
}

function isCurrent(pathname: string, item: NavItem): boolean {
  if (!item.match) return false;
  return pathname === item.match || pathname.startsWith(`${item.match}/`);
}

export function NavLinks({
  items,
  className,
  itemClassName,
  onNavigate,
}: {
  items: NavItem[];
  className?: string;
  itemClassName?: string;
  onNavigate?: () => void;
}) {
  const pathname = usePathname();
  return (
    <ul className={className}>
      {items.map((item) => {
        const current = isCurrent(pathname, item);
        return (
          <li key={item.href}>
            <Link
              href={item.href}
              aria-current={current ? "page" : undefined}
              {...(item.external && { target: "_blank", rel: "noopener noreferrer" })}
              onClick={onNavigate}
              className={cn(
                "relative inline-flex items-center rounded-full text-ink/75 transition-colors hover:text-ink",
                "aria-[current=page]:text-ink aria-[current=page]:after:absolute aria-[current=page]:after:inset-x-3 aria-[current=page]:after:-bottom-0.5 aria-[current=page]:after:h-px aria-[current=page]:after:bg-gold",
                itemClassName,
              )}
            >
              {item.label}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
