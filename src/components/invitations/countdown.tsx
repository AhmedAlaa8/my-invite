"use client";

import { useSyncExternalStore } from "react";
import { remainingUntil } from "@/lib/event-time";

interface Labels {
  days: string;
  hours: string;
  minutes: string;
  seconds: string;
  passed: string;
}

/** A shared one-second clock. The server snapshot is null, so no time is ever baked into HTML. */
function subscribe(onTick: () => void) {
  const id = window.setInterval(onTick, 1000);
  return () => window.clearInterval(id);
}
const nowInSeconds = () => Math.floor(Date.now() / 1000);
const noTimeOnServer = () => null;

/**
 * Live countdown to a fixed instant (computed on the server from the configured
 * date, time and venue time zone).
 */
export function Countdown({ target, labels }: { target: number; labels: Labels }) {
  const now = useSyncExternalStore(subscribe, nowInSeconds, noTimeOnServer);
  const left = now === null ? null : remainingUntil(target, now * 1000);

  if (left?.done) {
    return <p className="text-center text-lg text-(--inv-muted)">{labels.passed}</p>;
  }

  const units: [keyof Labels, number | undefined][] = [
    ["days", left?.days],
    ["hours", left?.hours],
    ["minutes", left?.minutes],
    ["seconds", left?.seconds],
  ];

  return (
    <div role="timer" aria-live="off" className="grid grid-cols-4 gap-2 sm:gap-3">
      {units.map(([key, value]) => (
        <div
          key={key}
          className="rounded-xl bg-(--inv-bg) px-1 py-3 text-center shadow-[0_6px_16px_-10px_rgb(0_0_0/0.35)] ring-1 ring-(--inv-line)"
        >
          <span
            className="block font-display text-[clamp(1.7rem,7vw,2.3rem)] leading-none font-bold text-(--inv-deep) tabular-nums"
            dir="ltr"
          >
            {value === undefined ? "–" : String(value).padStart(2, "0")}
          </span>
          <span className="mt-2 block text-xs text-(--inv-muted) sm:text-sm">{labels[key]}</span>
        </div>
      ))}
    </div>
  );
}
