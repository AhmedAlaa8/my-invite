"use client";

import { Check, ChevronDown, CircleCheck, LoaderCircle, Send, TriangleAlert, User, Users } from "lucide-react";
import { useId, useRef, useState, type FormEvent } from "react";
import { format } from "@/i18n/config";
import { demoRsvpErrors, demoRsvpSchema, guestsLabel, saveDemoRsvp, type DemoRsvp } from "@/lib/demo-rsvp";
import { cn } from "@/lib/utils";
import type { Locale } from "@/types";
import type { GardenArchRsvpCopy, RsvpErrorKey } from "@/types/garden-arch";

type Attendance = DemoRsvp["attendance"];
type Status = { kind: "idle" | "submitting" | "error" } | { kind: "saved"; rsvp: DemoRsvp };

/** Simulated round trip, so the loading state is visible as it would be with a real endpoint. */
const DEMO_LATENCY_MS = 900;

const control =
  "h-12 w-full rounded-[0.6rem] border border-transparent bg-(--ym-ivory) text-[0.92rem] text-(--ym-ink) shadow-sm transition " +
  "focus:border-(--ym-gold) focus:ring-3 focus:ring-(--ym-gold)/40 focus:outline-none " +
  "aria-invalid:border-[#f1a99f] aria-invalid:ring-2 aria-invalid:ring-[#f1a99f]/60";

function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null;
  return (
    <p id={id} className="mt-1.5 flex items-center gap-1 text-[0.8rem] font-medium text-[#ffd0c9]">
      <TriangleAlert className="size-3.5 shrink-0" aria-hidden="true" />
      {message}
    </p>
  );
}

function Required() {
  return (
    <span aria-hidden="true" className="ms-1 text-(--ym-gold)">
      *
    </span>
  );
}

/**
 * Demo RSVP: validates like a real form, then stores the response on this device only.
 * It never sends anything to a server or to a couple.
 */
export function RsvpForm({ slug, copy, locale }: { slug: string; copy: GardenArchRsvpCopy; locale: Locale }) {
  const id = useId();
  const formRef = useRef<HTMLFormElement>(null);
  const busy = useRef(false);
  const [status, setStatus] = useState<Status>({ kind: "idle" });
  const [errors, setErrors] = useState<Partial<Record<keyof DemoRsvp, RsvpErrorKey>>>({});
  const [attendance, setAttendance] = useState<Attendance | "">("");
  const err = (field: keyof DemoRsvp) => (errors[field] ? copy.errors[errors[field]] : undefined);
  const submitting = status.kind === "submitting";

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy.current) return;

    const data = new FormData(event.currentTarget);
    const parsed = demoRsvpSchema.safeParse({
      name: data.get("name") ?? "",
      attendance: attendance || undefined,
      // The count is disabled (and ignored) when the guest can't attend.
      guests: attendance === "not-attending" ? 1 : data.get("guests"),
    });
    if (!parsed.success) {
      const next = demoRsvpErrors(parsed.error);
      setErrors(next);
      const first = Object.keys(next)[0];
      formRef.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }

    setErrors({});
    busy.current = true;
    setStatus({ kind: "submitting" });
    await new Promise((resolve) => setTimeout(resolve, DEMO_LATENCY_MS));
    try {
      saveDemoRsvp(slug, parsed.data);
      setStatus({ kind: "saved", rsvp: parsed.data });
    } catch {
      setStatus({ kind: "error" });
    } finally {
      busy.current = false;
    }
  }

  if (status.kind === "saved") {
    const { rsvp } = status;
    return (
      <div
        role="status"
        className="mx-auto mt-6 max-w-[41rem] rounded-xl bg-(--ym-ivory) px-5 py-6 text-center text-(--ym-ink)"
      >
        <CircleCheck className="mx-auto size-9 text-(--ym-green)" aria-hidden="true" />
        <p className="mt-2 text-lg font-bold">{copy.successTitle}</p>
        <p className="mt-1 text-[0.95rem]">
          {rsvp.attendance === "attending"
            ? format(copy.successAttending, { name: rsvp.name, guests: guestsLabel(rsvp.guests, locale) })
            : format(copy.successNotAttending, { name: rsvp.name })}
        </p>
        <p className="mt-3 text-[0.8rem] text-(--ym-ink)/80">{copy.demoNote}</p>
        <button
          type="button"
          onClick={() => {
            setAttendance("");
            setStatus({ kind: "idle" });
          }}
          className="mt-4 rounded-full border border-(--ym-green) px-5 py-2 text-[0.85rem] font-bold text-(--ym-green) transition hover:bg-(--ym-green) hover:text-(--ym-ivory)"
        >
          {copy.again}
        </button>
      </div>
    );
  }

  const choices: { value: Attendance; label: string }[] = [
    { value: "attending", label: copy.yes },
    { value: "not-attending", label: copy.no },
  ];

  return (
    <form ref={formRef} onSubmit={onSubmit} noValidate className="mx-auto mt-5 max-w-[41.5rem]" aria-busy={submitting}>
      {Object.keys(errors).length > 0 && (
        <p className="sr-only" role="alert">
          {copy.fixErrors}
        </p>
      )}

      <div className="grid gap-5 md:grid-cols-[1.45fr_1fr] md:gap-x-7">
        <div>
          <label htmlFor={`${id}-name`} className="block text-[0.95rem] font-bold text-(--ym-ivory)">
            {copy.name}
            <Required />
          </label>
          <div className="relative mt-1.5">
            <User
              className="pointer-events-none absolute start-3 top-1/2 size-4 -translate-y-1/2 text-(--ym-ink)/60"
              aria-hidden="true"
            />
            <input
              id={`${id}-name`}
              name="name"
              type="text"
              autoComplete="name"
              required
              maxLength={80}
              placeholder={copy.namePlaceholder}
              aria-invalid={!!errors.name}
              aria-describedby={errors.name ? `${id}-name-error` : undefined}
              className={cn(control, "ps-9 pe-3 placeholder:text-(--ym-ink)/60")}
            />
          </div>
          <FieldError id={`${id}-name-error`} message={err("name")} />
        </div>

        <div>
          <label htmlFor={`${id}-guests`} className="block text-[0.95rem] font-bold text-(--ym-ivory)">
            {copy.guests}
            <Required />
          </label>
          <div className="relative mt-1.5">
            <Users
              className="pointer-events-none absolute start-3 top-1/2 size-4 -translate-y-1/2 text-(--ym-ink)/60"
              aria-hidden="true"
            />
            <select
              id={`${id}-guests`}
              name="guests"
              defaultValue="1"
              disabled={attendance === "not-attending"}
              aria-invalid={!!errors.guests}
              aria-describedby={errors.guests ? `${id}-guests-error` : undefined}
              className={cn(control, "appearance-none ps-9 pe-9 disabled:opacity-60")}
            >
              {Array.from({ length: 10 }, (_, i) => (
                <option key={i + 1} value={i + 1}>
                  {i + 1}
                </option>
              ))}
            </select>
            <ChevronDown
              className="pointer-events-none absolute end-3 top-1/2 size-4 -translate-y-1/2 text-(--ym-ink)"
              aria-hidden="true"
            />
          </div>
          <FieldError id={`${id}-guests-error`} message={err("guests")} />
        </div>
      </div>

      <fieldset
        className="mt-5"
        aria-invalid={!!errors.attendance}
        aria-describedby={errors.attendance ? `${id}-attendance-error` : undefined}
      >
        <legend className="text-[0.95rem] font-bold text-(--ym-ivory)">
          {copy.attendance}
          <Required />
        </legend>
        <div className="mt-2 grid gap-3 sm:grid-cols-2 md:gap-7">
          {choices.map((choice) => {
            const checked = attendance === choice.value;
            return (
              <label
                key={choice.value}
                className={cn(
                  "flex h-12 cursor-pointer items-center justify-center gap-2 rounded-[0.6rem] border bg-(--ym-ivory) px-4 text-[0.9rem] font-bold text-(--ym-ink) transition",
                  "has-focus-visible:ring-3 has-focus-visible:ring-(--ym-gold)/50",
                  checked
                    ? "border-(--ym-gold) bg-(--ym-beige) shadow-[inset_0_0_0_1px_var(--ym-gold)]"
                    : "border-transparent hover:border-(--ym-gold)/60",
                  errors.attendance && !checked && "border-[#f1a99f]",
                )}
              >
                <input
                  type="radio"
                  name="attendance"
                  value={choice.value}
                  checked={checked}
                  onChange={() => setAttendance(choice.value)}
                  className="sr-only"
                />
                {checked ? (
                  <Check className="size-4 text-(--ym-green)" strokeWidth={3} aria-hidden="true" />
                ) : (
                  <span aria-hidden="true" className="size-3.5 rounded-full border-[1.5px] border-(--ym-ink)/70" />
                )}
                {choice.label}
              </label>
            );
          })}
        </div>
        <FieldError id={`${id}-attendance-error`} message={err("attendance")} />
      </fieldset>

      {status.kind === "error" && (
        <p
          role="alert"
          className="mt-4 flex items-center justify-center gap-1.5 text-[0.85rem] font-medium text-[#ffd0c9]"
        >
          <TriangleAlert className="size-4" aria-hidden="true" />
          {copy.saveFailed}
        </p>
      )}

      <button
        type="submit"
        disabled={submitting}
        className="mx-auto mt-7 flex h-12 w-full max-w-[21rem] items-center justify-center gap-2 rounded-full bg-[linear-gradient(to_bottom,#e2c27c,var(--ym-gold))] text-[0.95rem] font-bold text-(--ym-ink) shadow-[0_10px_20px_-12px_rgb(0_0_0/0.8)] transition duration-300 hover:shadow-[0_0_0_2px_var(--ym-ivory)] hover:brightness-105 disabled:cursor-wait disabled:opacity-80"
      >
        {submitting ? (
          <LoaderCircle className="size-4 animate-spin" aria-hidden="true" />
        ) : (
          <Send className="size-4 rtl:-scale-x-100" aria-hidden="true" />
        )}
        {submitting ? copy.submitting : copy.submit}
      </button>
      <p className="mx-auto mt-3 max-w-[16rem] text-center text-[0.75rem] leading-relaxed text-(--ym-ivory)/80 sm:max-w-none">
        {copy.demoNote}
      </p>
    </form>
  );
}
