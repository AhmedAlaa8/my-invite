import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export function Badge({
  children,
  tone = "neutral",
  className,
}: {
  children: ReactNode;
  tone?: "neutral" | "gold" | "sample" | "confirmed";
  className?: string;
}) {
  const tones = {
    neutral: "bg-surface/90 text-ink ring-1 ring-line backdrop-blur",
    gold: "bg-gold/12 text-gold ring-1 ring-gold/35",
    sample: "bg-[#2a2210] text-[#f2d394] ring-1 ring-[#5c4a22]",
    confirmed: "bg-[#0f2a22] text-[#9fe0bf] ring-1 ring-[#1f5a45]",
  };
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs leading-none font-medium",
        tones[tone],
        className,
      )}
    >
      {children}
    </span>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  body,
  align = "start",
  id,
  as: Tag = "h2",
  className,
}: {
  eyebrow?: string;
  title: string;
  body?: string;
  align?: "start" | "center";
  id?: string;
  as?: "h1" | "h2";
  className?: string;
}) {
  return (
    <div className={cn("max-w-2xl", align === "center" && "mx-auto text-center", className)}>
      {eyebrow && <p className="eyebrow mb-4">{eyebrow}</p>}
      <Tag id={id} className="font-display text-display-sm font-semibold text-balance text-ink">
        {title}
      </Tag>
      {body && <p className="mt-4 text-base text-pretty text-muted sm:text-lg">{body}</p>}
    </div>
  );
}

/** Colour chips with their names — colour is never the only carrier of meaning. */
export function Swatches({
  swatches,
  size = "sm",
  showNames = false,
}: {
  swatches: { name: string; hex: string }[];
  size?: "sm" | "md";
  showNames?: boolean;
}) {
  if (showNames) {
    return (
      <ul className="flex flex-wrap gap-x-6 gap-y-3">
        {swatches.map((s) => (
          <li key={s.hex + s.name} className="flex items-center gap-2.5">
            <span aria-hidden className="size-8 rounded-full ring-1 ring-line" style={{ backgroundColor: s.hex }} />
            <span className="text-sm leading-tight">
              <span className="block font-medium text-ink">{s.name}</span>
              <span className="block font-mono text-xs text-muted" dir="ltr">
                {s.hex}
              </span>
            </span>
          </li>
        ))}
      </ul>
    );
  }
  return (
    <ul className="flex -space-x-1.5 rtl:space-x-reverse" aria-label={swatches.map((s) => s.name).join(", ")}>
      {swatches.map((s) => (
        <li
          key={s.hex + s.name}
          title={s.name}
          className={cn("rounded-full ring-2 ring-surface", size === "sm" ? "size-4" : "size-6")}
          style={{ backgroundColor: s.hex }}
        />
      ))}
    </ul>
  );
}
