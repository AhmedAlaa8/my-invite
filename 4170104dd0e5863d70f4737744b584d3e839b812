"use client";

import { Check, Copy, FlaskConical, RotateCcw } from "lucide-react";
import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

export interface ScanLabels {
  title: string;
  badge: string;
  body: string;
  start: string;
  reset: string;
  duplicate: string;
  steps: { title: string; body: string }[];
  done: string;
  duplicateResult: string;
}

/**
 * A purely visual walkthrough of the scanning flow. It makes no request and never
 * says a guest was verified — every state is worded as what a live system *would* do.
 */
export function ScanSimulation({ labels }: { labels: ScanLabels }) {
  // -1 = not started; 0..n-1 = active step; n = finished.
  const [step, setStep] = useState(-1);
  const [duplicate, setDuplicate] = useState(false);
  const total = labels.steps.length;
  const running = step >= 0 && step < total;

  useEffect(() => {
    if (!running) return;
    const reduce = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false;
    const id = window.setTimeout(() => setStep((s) => s + 1), reduce ? 150 : 900);
    return () => window.clearTimeout(id);
  }, [running, step]);

  const reset = () => {
    setStep(-1);
    setDuplicate(false);
  };

  return (
    <div className="rounded-[2rem] border border-(--inv-line) bg-(--inv-surface) p-6 sm:p-8">
      <div className="flex flex-wrap items-center gap-3">
        <h2 id="sim-title" className="font-display text-2xl font-semibold text-(--inv-ink)">
          {labels.title}
        </h2>
        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#fdf1dc] px-2.5 py-1 text-xs font-medium text-[#7a4b0c] ring-1 ring-[#e9c98f]">
          <FlaskConical aria-hidden className="size-3.5" />
          {labels.badge}
        </span>
      </div>
      <p className="mt-2 text-sm text-(--inv-muted)">{labels.body}</p>

      <ol className="mt-6 space-y-3" aria-live="polite">
        {labels.steps.map((s, i) => {
          const state = step > i ? "done" : step === i ? "active" : "idle";
          return (
            <li
              key={s.title}
              className={cn(
                "flex gap-4 rounded-2xl border p-4 transition-colors",
                state === "idle" ? "border-dashed border-(--inv-line)" : "border-(--inv-strong)/40 bg-(--inv-bg)",
              )}
              aria-current={state === "active" ? "step" : undefined}
            >
              <span
                className={cn(
                  "inline-flex size-8 shrink-0 items-center justify-center rounded-full text-sm font-semibold",
                  state === "done"
                    ? "bg-(--inv-strong) text-(--inv-on-strong)"
                    : "border border-(--inv-line) text-(--inv-muted)",
                  state === "active" && "animate-pulse border-(--inv-strong) text-(--inv-strong)",
                )}
              >
                {state === "done" ? <Check aria-hidden className="size-4" /> : i + 1}
              </span>
              <div>
                <p className="font-semibold text-(--inv-ink)">{s.title}</p>
                <p className="text-sm text-(--inv-muted)">{s.body}</p>
              </div>
            </li>
          );
        })}
      </ol>

      {step >= total && (
        <p role="status" className="mt-5 rounded-xl bg-(--inv-bg) p-4 text-sm font-medium text-(--inv-ink)">
          {duplicate ? labels.duplicateResult : labels.done}
        </p>
      )}

      <div className="mt-6 flex flex-wrap gap-3">
        {step === -1 && (
          <button
            type="button"
            onClick={() => setStep(0)}
            className="inline-flex h-11 items-center gap-2 rounded-full bg-(--inv-strong) px-5 text-sm font-medium text-(--inv-on-strong) hover:brightness-110"
          >
            {labels.start}
          </button>
        )}
        {step >= total && !duplicate && (
          <button
            type="button"
            onClick={() => setDuplicate(true)}
            className="inline-flex h-11 items-center gap-2 rounded-full px-5 text-sm font-medium text-(--inv-ink) ring-1 ring-(--inv-line) hover:ring-(--inv-strong)"
          >
            <Copy aria-hidden className="size-4" />
            {labels.duplicate}
          </button>
        )}
        {step >= total && (
          <button
            type="button"
            onClick={reset}
            className="inline-flex h-11 items-center gap-2 rounded-full px-5 text-sm font-medium text-(--inv-ink) ring-1 ring-(--inv-line) hover:ring-(--inv-strong)"
          >
            <RotateCcw aria-hidden className="size-4" />
            {labels.reset}
          </button>
        )}
      </div>
    </div>
  );
}
