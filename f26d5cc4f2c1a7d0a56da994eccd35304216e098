import { cn } from "@/lib/utils";

/**
 * Pearls, dividers and surfaces of the Soft Romantic template, drawn in SVG/CSS so they stay
 * crisp at any size. Florals are the only photographic pieces (see assets.ts).
 */

/** Blush satin: two soft diagonal sheens over a blush wash, lit from the top. */
export const SATIN_BACKGROUND = [
  "radial-gradient(110% 55% at 50% 0%, rgb(255 255 255 / 0.7), transparent 62%)",
  "linear-gradient(118deg, transparent 0 16%, rgb(255 255 255 / 0.38) 25%, transparent 35%, transparent 56%, rgb(255 255 255 / 0.3) 65%, transparent 76%)",
  "linear-gradient(180deg, var(--sr-blush-light), var(--sr-blush) 58%, var(--sr-blush-light))",
].join(", ");

/** Ivory satin for cards: a faint sheen across warm ivory. */
export const IVORY_SATIN = [
  "linear-gradient(125deg, rgb(255 255 255 / 0.9), transparent 38%, rgb(255 255 255 / 0.5) 62%, transparent 85%)",
  "linear-gradient(180deg, var(--sr-pearl), var(--sr-ivory))",
].join(", ");

/** A single pearl: ivory with a highlight and a soft blush shadow. */
function Pearl({ cx, cy, r }: { cx: number; cy: number; r: number }) {
  return (
    <g>
      <circle cx={cx} cy={cy} r={r} fill="url(#sr-pearl)" />
      <circle cx={cx - r * 0.35} cy={cy - r * 0.38} r={r * 0.32} fill="#fff" opacity="0.85" />
    </g>
  );
}

/** The shared pearl shading. Rendered once per page; every pearl refers to it by id. */
export function PearlDefs() {
  return (
    <svg aria-hidden="true" width="0" height="0" className="absolute">
      <defs>
        <radialGradient id="sr-pearl" cx="0.38" cy="0.34" r="0.75">
          <stop offset="0" stopColor="#fffdf9" />
          <stop offset="0.55" stopColor="#f6e9e2" />
          <stop offset="1" stopColor="#d9b8ac" />
        </radialGradient>
      </defs>
    </svg>
  );
}

/** A champagne hairline with a pearl at its centre and a smaller one near each end. */
export function PearlDivider({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 240 20" aria-hidden="true" className={cn("h-auto", className)}>
      <path d="M8 10H104M136 10H232" stroke="currentColor" strokeWidth="1" strokeLinecap="round" />
      <path d="M104 10l6-4 6 4-6 4zM124 10l6-4 6 4-6 4z" fill="none" stroke="currentColor" strokeWidth="0.9" />
      <Pearl cx={120} cy={10} r={6} />
      <Pearl cx={6} cy={10} r={2.6} />
      <Pearl cx={234} cy={10} r={2.6} />
    </svg>
  );
}

/** A strand of graduated pearls hanging in a gentle arc. */
export function PearlStrand({ className, count = 15 }: { className?: string; count?: number }) {
  const pearls = Array.from({ length: count }, (_, i) => {
    const t = i / (count - 1);
    const x = 8 + t * 224;
    const y = 6 + Math.sin(t * Math.PI) * 18;
    // Largest at the centre, smallest at the clasps.
    const r = 2.6 + Math.sin(t * Math.PI) * 3.2;
    return { x: Math.round(x * 10) / 10, y: Math.round(y * 10) / 10, r: Math.round(r * 10) / 10 };
  });
  return (
    <svg viewBox="0 0 240 34" aria-hidden="true" className={cn("h-auto", className)}>
      <path
        d={`M${pearls.map((p) => `${p.x} ${p.y}`).join(" L")}`}
        fill="none"
        stroke="currentColor"
        strokeWidth="0.8"
      />
      {pearls.map((p) => (
        <Pearl key={p.x} cx={p.x} cy={p.y} r={p.r} />
      ))}
    </svg>
  );
}

/** A small cluster of three pearls on a champagne sprig, for card corners. */
export function PearlSprig({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" aria-hidden="true" className={cn("h-auto", className)}>
      <path d="M3 3C12 6 20 12 26 22M3 3C6 12 12 20 22 26" fill="none" stroke="currentColor" strokeWidth="0.9" />
      <path d="M14 8c3-3 7-3 9 0-3 2-6 2-9 0zM8 14c-3 3-3 7 0 9 2-3 2-6 0-9z" fill="currentColor" opacity="0.45" />
      <Pearl cx={26} cy={22} r={3.2} />
      <Pearl cx={22} cy={26} r={3.2} />
      <Pearl cx={5} cy={5} r={2.6} />
    </svg>
  );
}
