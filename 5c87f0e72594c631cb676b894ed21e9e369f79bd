"use client";

import { useSyncExternalStore } from "react";
import { remainingUntil } from "@/lib/event-time";
import type { Locale } from "@/types";
import type { GardenArchCopy } from "@/types/garden-arch";

type Labels = GardenArchCopy["countdown"];

/** A shared one-second clock. The server snapshot is null, so no time is ever baked into HTML. */
function subscribe(onTick: () => void) {
  const id = window.setInterval(onTick, 1000);
  return () => window.clearInterval(id);
}
const nowInSeconds = () => Math.floor(Date.now() / 1000);
const noTimeOnServer = () => null;

/** Time left until `target` (epoch ms), ticking each second; `null` on the server and first paint. */
export function useCountdown(target: number) {
  const now = useSyncExternalStore(subscribe, nowInSeconds, noTimeOnServer);
  return now === null ? null : remainingUntil(target, now * 1000);
}

/**
 * Four ivory cards counting down to `target` (epoch ms). Laid out as in the design, days on
 * the left and seconds on the right — so in Arabic (RTL) seconds come first in reading order.
 */
export function CountdownTimer({
  target,
  labels,
  passed,
  locale,
}: {
  target: number;
  labels: Labels;
  passed: string;
  locale: Locale;
}) {
  const left = useCountdown(target);

  const units: [keyof Labels, number | undefined][] = [
    ["days", left?.days],
    ["hours", left?.hours],
    ["minutes", left?.minutes],
    ["seconds", left?.seconds],
  ];
  if (locale === "ar") units.reverse();

  return (
    <>
      <div role="timer" aria-live="off" className="grid grid-cols-4 gap-2 md:gap-4">
        {units.map(([key, value]) => (
          <div
            key={key}
            className="rounded-[0.7rem] border border-(--ym-beige) bg-[linear-gradient(to_bottom,#fffdf9,#f6eee1)] px-1 pt-2.5 pb-2 text-center shadow-[0_6px_14px_-10px_rgb(32_37_28/0.5)]"
          >
            <span
              dir="ltr"
              className="block text-[clamp(1.6rem,7.4vw,2.1rem)] leading-none font-bold text-(--ym-green) tabular-nums"
            >
              {value === undefined ? "–" : String(value).padStart(2, "0")}
            </span>
            <span className="mt-1.5 block text-[0.82rem] text-(--ym-ink)">{labels[key]}</span>
          </div>
        ))}
      </div>
      {left?.done && <p className="mt-2.5 text-center text-[0.8rem] text-(--ym-ink)">{passed}</p>}
    </>
  );
}
