"use client";

import { CheckCircle2, FlaskConical } from "lucide-react";
import { useEffect, useRef } from "react";

/**
 * The panel shown after a submission. `demo` is visually distinct from `delivered`
 * and says plainly that nothing was sent. Focus moves here so the result is announced.
 */
export function FormResult({
  kind,
  title,
  body,
  action,
  onAction,
}: {
  kind: "demo" | "delivered";
  title: string;
  body: string;
  action: string;
  onAction: () => void;
}) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => ref.current?.focus(), []);
  const Icon = kind === "delivered" ? CheckCircle2 : FlaskConical;

  return (
    <div
      ref={ref}
      tabIndex={-1}
      role="status"
      className="rounded-2xl border border-(--field-line,var(--color-line)) bg-(--field-bg,white) p-6 text-center outline-none sm:p-8"
    >
      <Icon
        aria-hidden
        className={kind === "delivered" ? "mx-auto size-10 text-[#1d6b45]" : "mx-auto size-10 text-[#9a5b0c]"}
      />
      <h3 className="mt-4 text-xl font-semibold text-(--field-ink,var(--color-espresso))">{title}</h3>
      <p className="mx-auto mt-2 max-w-md text-sm text-(--field-muted,var(--color-muted))">{body}</p>
      <button
        type="button"
        onClick={onAction}
        className="mt-6 inline-flex h-11 items-center rounded-full px-5 text-sm font-medium text-(--field-ink,var(--color-espresso)) ring-1 ring-(--field-line,var(--color-line)) hover:ring-(--field-accent,var(--color-gold-deep))"
      >
        {action}
      </button>
    </div>
  );
}
