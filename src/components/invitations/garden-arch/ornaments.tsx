import { cn } from "@/lib/utils";

/** Gold line ornaments of the Yousef & Maryam design, drawn in SVG (they take `currentColor`). */

/** Two leaves meeting at a diamond, with a hairline to each side: ——•❦◆❦•—— */
export function GoldDivider({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 240 20" fill="none" aria-hidden="true" className={cn("h-auto", className)}>
      <path d="M0 10H92M148 10H240" stroke="currentColor" strokeWidth="1" />
      <circle cx="95" cy="10" r="1.8" fill="currentColor" />
      <circle cx="145" cy="10" r="1.8" fill="currentColor" />
      <path d="M116 10C110 3.5 104 3.8 100 10C104 16.2 110 16.5 116 10Z" fill="currentColor" opacity="0.9" />
      <path d="M124 10C130 3.5 136 3.8 140 10C136 16.2 130 16.5 124 10Z" fill="currentColor" opacity="0.9" />
      <path d="M120 4L123.5 10L120 16L116.5 10Z" fill="currentColor" />
    </svg>
  );
}

/**
 * The arrow-and-sprig flourish that sits beside headings: ➳——❦. Points inline-start by default;
 * `flip` mirrors it for the other side of the heading.
 */
export function Flourish({ flip, className }: { flip?: boolean; className?: string }) {
  return (
    <svg viewBox="0 0 96 20" fill="none" aria-hidden="true" className={cn("h-auto", flip && "-scale-x-100", className)}>
      {/* sprig */}
      <path d="M14 10C10 5 5 4 1 5C4 9 9 11 14 10Z" fill="currentColor" />
      <path d="M14 10C10 15 5 16 1 15C4 11 9 9 14 10Z" fill="currentColor" opacity="0.8" />
      <path d="M22 10C19 6 15.5 5 12.5 6C15 9 18.5 10.5 22 10Z" fill="currentColor" opacity="0.85" />
      <path d="M22 10C19 14 15.5 15 12.5 14C15 11 18.5 9.5 22 10Z" fill="currentColor" opacity="0.7" />
      {/* shaft and arrow head */}
      <path d="M8 10H88" stroke="currentColor" strokeWidth="1.1" />
      <path d="M95 10L84 5.5L87.5 10L84 14.5Z" fill="currentColor" />
    </svg>
  );
}

/** Leaves along one side of the wreath, as [x, y, rotation°]. */
const WREATH_LEAVES: [number, number, number][] = Array.from({ length: 11 }, (_, i) => {
  const a = ((105 + i * 15) * Math.PI) / 180;
  const x = 50 + 40 * Math.cos(a);
  const y = 50 + 40 * Math.sin(a);
  const tangent = (a * 180) / Math.PI + 90 + (i % 2 ? 28 : -28);
  return [Number(x.toFixed(2)), Number(y.toFixed(2)), Math.round(tangent)];
});

/** Laurel wreath around the couple's monogram. */
export function Wreath({ className }: { className?: string }) {
  const side = (
    <>
      <path d="M50 92C26 90 9 72 10 48C11 32 18 21 27 14" stroke="currentColor" strokeWidth="0.9" fill="none" />
      {WREATH_LEAVES.map(([x, y, r]) => (
        <ellipse
          key={`${x}-${y}`}
          cx={x}
          cy={y}
          rx="5.2"
          ry="2.1"
          transform={`rotate(${r} ${x} ${y})`}
          fill="currentColor"
        />
      ))}
      <circle cx="29" cy="12.5" r="1.6" fill="currentColor" />
    </>
  );
  return (
    <svg viewBox="0 0 100 100" aria-hidden="true" className={className}>
      <g>{side}</g>
      <g transform="translate(100 0) scale(-1 1)">{side}</g>
      <path d="M44 91L50 95L56 91" stroke="currentColor" strokeWidth="0.9" fill="none" />
      <circle cx="50" cy="93" r="2" fill="currentColor" />
    </svg>
  );
}

/** Subtle geometric lattice (eight-point stars) used on the footer, as a CSS background. */
export const LATTICE_BACKGROUND =
  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='48' height='48' viewBox='0 0 48 48'%3E%3Cg fill='none' stroke='%23D6B46A' stroke-width='0.8'%3E%3Cpath d='M24 6l5 13 13 5-13 5-5 13-5-13-13-5 13-5z'/%3E%3Cpath d='M11 11h26v26H11z' transform='rotate(45 24 24)'/%3E%3Cpath d='M0 0l6 6M48 0l-6 6M0 48l6-6M48 48l-6-6'/%3E%3C/g%3E%3C/svg%3E\")";

/** The same lattice in warm stone, for the carved masonry around the arch. */
export const MASONRY_BACKGROUND = LATTICE_BACKGROUND.replace("%23D6B46A", "%23A78A45");

/** Small gold crest at the crown of the arch. */
export function ArchCrest({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 60 24" fill="none" aria-hidden="true" className={className}>
      <path d="M30 2L34 12L30 22L26 12Z" fill="currentColor" />
      <path d="M24 12C19 6 12 5 6 8C11 13 18 15 24 12Z" fill="currentColor" opacity="0.85" />
      <path d="M36 12C41 6 48 5 54 8C49 13 42 15 36 12Z" fill="currentColor" opacity="0.85" />
      <circle cx="3" cy="9" r="1.5" fill="currentColor" />
      <circle cx="57" cy="9" r="1.5" fill="currentColor" />
    </svg>
  );
}

/** Gold filigree for a card corner (top-start by default; rotate for the others). */
export function CornerFiligree({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" fill="none" aria-hidden="true" className={className}>
      <g stroke="currentColor" strokeWidth="0.9" strokeLinecap="round">
        <path d="M2 30C2 14 14 2 30 2" />
        <path d="M7 30C7 17 17 7 30 7" opacity="0.6" />
        <path d="M12 12C16 16 16 22 12 24C9 25 8 21 11 20" />
        <path d="M18 6C20 10 25 11 27 9" />
        <path d="M6 18C10 20 11 25 9 27" />
      </g>
      <circle cx="12" cy="12" r="1.6" fill="currentColor" />
    </svg>
  );
}
