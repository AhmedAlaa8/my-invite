"use client";

import type { GardenArchCopy } from "@/types/garden-arch";
import { useCountdown } from "../garden-arch/countdown-timer";

/**
 * Four pearl tiles counting down to `target` (epoch ms), on the same one-second clock as the
 * Garden Arch countdown (no time is baked into the HTML). Days sit on the reading start side.
 */
export function PearlCountdown({
  target,
  labels,
  passed,
}: {
  target: number;
  labels: GardenArchCopy["countdown"];
  passed: string;
}) {
  const left = useCountdown(target);
  const units = [
    ["days", left?.days],
    ["hours", left?.hours],
    ["minutes", left?.minutes],
    ["seconds", left?.seconds],
  ] as const;

  return (
    <>
      <div role="timer" aria-live="off" className="grid grid-cols-4 gap-2.5 sm:gap-4">
        {units.map(([key, value]) => (
          <div
            key={key}
            className="relative rounded-[1.4rem] bg-[linear-gradient(160deg,#fffdfb,var(--sr-ivory)_55%,#f6e6e2)] px-1 pt-4 pb-3 text-center shadow-[0_14px_28px_-18px_rgb(90_47_59/0.55),inset_0_1px_0_#fff,inset_0_0_0_1px_rgb(207_174_120/0.45)] sm:pt-5 sm:pb-4"
          >
            {/* A seed pearl on each tile's crown. */}
            <span
              aria-hidden="true"
              className="absolute -top-1.5 left-1/2 size-3 -translate-x-1/2 rounded-full bg-[radial-gradient(circle_at_35%_30%,#fff,#f3e4dc_55%,#d4b0a3)] shadow-[0_1px_2px_rgb(90_47_59/0.3)]"
            />
            <span
              dir="ltr"
              className="block font-[family-name:var(--font-cormorant)] text-[clamp(1.85rem,8vw,2.6rem)] leading-none font-bold text-(--sr-rosewood) lining-nums tabular-nums"
            >
              {value === undefined ? "–" : String(value).padStart(2, "0")}
            </span>
            <span className="mt-1.5 block text-[0.8rem] font-bold text-(--sr-muted) sm:text-[0.88rem]">
              {labels[key]}
            </span>
          </div>
        ))}
      </div>
      {left?.done && <p className="mt-3 text-center text-[0.85rem] text-(--sr-ink)">{passed}</p>}
    </>
  );
}
