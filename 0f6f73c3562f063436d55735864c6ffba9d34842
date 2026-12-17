import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/** A slim leaf-and-diamond divider drawn in the design's accent colour (as on the printed cards). */
export function Ornament({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 240 24"
      aria-hidden
      className={cn("mx-auto h-5 w-44 text-(--inv-accent)", className)}
      fill="none"
      stroke="currentColor"
      strokeWidth="1"
      strokeLinecap="round"
    >
      <path d="M8 12h78" opacity="0.6" />
      <path d="M154 12h78" opacity="0.6" />
      <path d="M120 6l6 6-6 6-6-6z" fill="currentColor" stroke="none" />
      <path d="M102 12c5-6 9-6 12 0M138 12c-5-6-9-6-12 0" />
      <path d="M98 12c4 4 8 5 13 2M142 12c-4 4-8 5-13 2" />
    </svg>
  );
}

/** A small botanical sprig: a curved stem with paired leaves. Mirror it with `flip`. */
export function Sprig({ className, flip = false }: { className?: string; flip?: boolean }) {
  return (
    <svg
      viewBox="0 0 64 24"
      aria-hidden
      className={cn("h-4 w-11 text-(--inv-accent)", flip && "-scale-x-100", className)}
      fill="currentColor"
    >
      <path d="M2 12c18 0 34-1 60-1" fill="none" stroke="currentColor" strokeWidth="1" />
      {[14, 26, 38, 50].map((x, i) => (
        <g key={x} transform={`translate(${x} 11.5)`}>
          <ellipse cx="0" cy="-4" rx="2.2" ry="5" transform={`rotate(${35 - i * 4})`} opacity="0.9" />
          <ellipse cx="0" cy="4" rx="2.2" ry="5" transform={`rotate(${-35 + i * 4})`} opacity="0.75" />
        </g>
      ))}
    </svg>
  );
}

/** Section heading as on the reference cards: sprig · calligraphic title · sprig. */
export function SectionTitle({ id, children, eyebrow }: { id: string; children: ReactNode; eyebrow?: string }) {
  return (
    <div className="text-center">
      <div className="flex items-center justify-center gap-3">
        <Sprig flip />
        <h2
          id={id}
          className="font-display text-[clamp(1.6rem,5.5vw,2.1rem)] leading-tight font-bold text-(--inv-deep)"
        >
          {children}
        </h2>
        <Sprig />
      </div>
      {eyebrow && <p className="mt-1 text-sm text-(--inv-muted)">{eyebrow}</p>}
    </div>
  );
}

/** Thin gold "corner brackets" — the frame the printed cards draw around their QR codes. */
export function CornerFrame({ children, className }: { children: ReactNode; className?: string }) {
  const corner = "pointer-events-none absolute size-6 border-(--inv-accent)";
  return (
    <div className={cn("relative p-4", className)}>
      <span aria-hidden className={cn(corner, "start-0 top-0 rounded-ss-lg border-s-2 border-t-2")} />
      <span aria-hidden className={cn(corner, "end-0 top-0 rounded-se-lg border-e-2 border-t-2")} />
      <span aria-hidden className={cn(corner, "start-0 bottom-0 rounded-es-lg border-s-2 border-b-2")} />
      <span aria-hidden className={cn(corner, "end-0 bottom-0 rounded-ee-lg border-e-2 border-b-2")} />
      {children}
    </div>
  );
}

/** Two initials for the monogram, e.g. "ي & م" or "A & S". */
export function monogramInitials(names: [string, string]): string {
  return names.map((n) => Array.from(n.trim())[0] ?? "").join(" & ");
}

/** The couple's initials inside a gold laurel wreath (the badge at the centre of the top bar). */
export function Monogram({ initials, className }: { initials: string; className?: string }) {
  const leaves = Array.from({ length: 9 }, (_, i) => i);
  return (
    <span className={cn("relative inline-flex size-14 items-center justify-center text-(--inv-accent)", className)}>
      <svg viewBox="0 0 64 64" aria-hidden className="absolute inset-0 size-full" fill="currentColor">
        {[1, -1].map((side) => (
          <g key={side} transform={side === -1 ? "translate(64 0) scale(-1 1)" : undefined}>
            <path d="M20 54C9 47 5 34 9 21" fill="none" stroke="currentColor" strokeWidth="1" />
            {leaves.map((i) => {
              const t = i / (leaves.length - 1);
              const angle = 200 - t * 130;
              const rad = (angle * Math.PI) / 180;
              const x = 32 + Math.cos(rad) * 25;
              const y = 34 - Math.sin(rad) * 25;
              return (
                <ellipse
                  key={i}
                  cx={x.toFixed(2)}
                  cy={y.toFixed(2)}
                  rx="1.7"
                  ry="4"
                  transform={`rotate(${(90 - angle + 25).toFixed(1)} ${x.toFixed(2)} ${y.toFixed(2)})`}
                  opacity={0.95 - t * 0.25}
                />
              );
            })}
          </g>
        ))}
      </svg>
      <span dir="auto" className="relative font-arabic-display text-[0.95rem] leading-none font-bold whitespace-nowrap">
        {initials}
      </span>
    </span>
  );
}

/**
 * A line drawing of an arched hall with hanging lanterns, in the design's colours. Used for
 * the venue card instead of a stock photo, which would wrongly suggest a picture of the venue.
 */
export function ArchScene({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 320 200"
      aria-hidden
      className={cn("h-full w-full", className)}
      preserveAspectRatio="xMidYMid slice"
    >
      <rect width="320" height="200" fill="var(--inv-deep)" />
      <rect width="320" height="200" fill="url(#archGlow)" />
      <defs>
        <radialGradient id="archGlow" cx="50%" cy="70%" r="65%">
          <stop offset="0%" stopColor="var(--inv-accent)" stopOpacity="0.45" />
          <stop offset="100%" stopColor="var(--inv-accent)" stopOpacity="0" />
        </radialGradient>
      </defs>
      <g fill="none" stroke="var(--inv-accent)" strokeWidth="1.2" opacity="0.9">
        {/* Colonnade */}
        {[34, 98, 222, 286].map((x) => (
          <path key={x} d={`M${x - 22} 200V110a22 22 0 0 1 44 0V200`} opacity="0.55" />
        ))}
        {/* Grand arch */}
        <path d="M110 200V92a50 50 0 0 1 100 0V200" strokeWidth="1.6" />
        <path d="M118 200V94a42 42 0 0 1 84 0V200" opacity="0.6" />
        {/* Steps */}
        <path d="M96 188h128M86 196h148" opacity="0.7" />
        {/* Lanterns */}
        {[70, 160, 250].map((x, i) => (
          <g key={x} transform={`translate(${x} ${i === 1 ? 18 : 30})`}>
            <path d="M0 0v14" opacity="0.7" />
            <path d="M-6 14h12l-2 4v12l2 4h-12l2-4v-12z" />
            <circle cx="0" cy="24" r="2.5" fill="var(--inv-accent)" stroke="none" />
          </g>
        ))}
      </g>
    </svg>
  );
}
