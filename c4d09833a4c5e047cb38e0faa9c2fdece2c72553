"use client";

import { Check, Loader2, Send, UserRound, X } from "lucide-react";
import { useId, useRef, useState, type FormEvent } from "react";
import { FormResult } from "@/components/forms/form-result";
import { focusFirstError, postForm } from "@/components/forms/submit";
import type { Dictionary } from "@/i18n/dictionaries/en";
import { cn } from "@/lib/utils";
import { fieldErrors, rsvpSchema, type FormErrorKey } from "@/lib/validation";

type Attendance = "attending" | "not-attending";
type Status = "idle" | "submitting" | "demo" | "delivered";

export interface RsvpLabels {
  rsvp: Dictionary["rsvp"];
  form: Dictionary["form"];
}

/** Controls sit on the deep RSVP card: light fields, gold primary action. */
const field =
  "block h-12 w-full rounded-lg border border-transparent bg-[#fffdf8] px-4 text-[0.95rem] text-(--inv-ink) shadow-sm " +
  "placeholder:text-(--inv-muted)/80 focus:border-(--inv-accent) focus:ring-3 focus:ring-(--inv-accent)/35 focus:outline-none " +
  "aria-invalid:border-[#f3a39a] aria-invalid:ring-2 aria-invalid:ring-[#f3a39a]/50";

function ErrorText({ id, children }: { id: string; children?: string }) {
  if (!children) return null;
  return (
    <p id={id} className="mt-1.5 text-sm font-medium text-[#ffc9c2]">
      {children}
    </p>
  );
}

export function RsvpForm({ designSlug, labels }: { designSlug: string; labels: RsvpLabels }) {
  const id = useId();
  const formRef = useRef<HTMLFormElement>(null);
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<Record<string, FormErrorKey>>({});
  const [formError, setFormError] = useState<string>("");
  const [attendance, setAttendance] = useState<Attendance | "">("");
  const { rsvp: t, form } = labels;
  const err = (f: string) => (errors[f] ? form.errors[errors[f]] : undefined);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = Object.fromEntries(new FormData(event.currentTarget));
    const body = { ...data, designSlug, attendance, guests: attendance === "attending" ? data.guests : undefined };

    const parsed = rsvpSchema.safeParse(body);
    if (!parsed.success) {
      const next = fieldErrors(parsed.error);
      setErrors(next);
      setFormError(form.fixErrors);
      focusFirstError(formRef.current, next);
      return;
    }

    setErrors({});
    setFormError("");
    setStatus("submitting");
    const result = await postForm("/api/rsvp", body);
    switch (result.status) {
      case "demo":
      case "delivered":
        setStatus(result.status);
        return;
      case "invalid":
        setErrors(result.errors);
        setFormError(result.errors.form ? form.errors[result.errors.form] : form.fixErrors);
        focusFirstError(formRef.current, result.errors);
        break;
      case "network":
        setFormError(form.networkError);
        break;
      default:
        setFormError(form.serverError);
    }
    setStatus("idle");
  }

  if (status === "demo" || status === "delivered") {
    return (
      <FormResult
        kind={status}
        title={status === "demo" ? t.demoTitle : t.sentTitle}
        body={status === "demo" ? t.demoBody : t.sentBody}
        action={t.another}
        onAction={() => {
          setStatus("idle");
          setAttendance("");
        }}
      />
    );
  }

  const choices: { value: Attendance; label: string; icon: typeof Check }[] = [
    { value: "attending", label: t.attending, icon: Check },
    { value: "not-attending", label: t.notAttending, icon: X },
  ];

  return (
    <form ref={formRef} onSubmit={onSubmit} noValidate className="space-y-5 text-start">
      {formError && (
        <p role="alert" className="rounded-lg bg-[#5c1d1d]/70 px-4 py-2.5 text-sm font-medium text-[#ffe1dc]">
          {formError}
        </p>
      )}

      <div className="grid gap-4 sm:grid-cols-[1.6fr_1fr]">
        <div>
          <label htmlFor={`${id}-name`} className="mb-1.5 block text-sm font-medium">
            {t.name} <span className="text-(--inv-accent)">*</span>
          </label>
          <div className="relative">
            <UserRound
              aria-hidden
              className="pointer-events-none absolute end-3.5 top-1/2 size-4 -translate-y-1/2 text-(--inv-accent)"
            />
            <input
              id={`${id}-name`}
              name="name"
              autoComplete="name"
              placeholder={t.namePlaceholder}
              maxLength={80}
              required
              aria-invalid={errors.name ? true : undefined}
              aria-describedby={errors.name ? `${id}-name-error` : undefined}
              className={cn(field, "pe-10")}
            />
          </div>
          <ErrorText id={`${id}-name-error`}>{err("name")}</ErrorText>
        </div>
        <div>
          <label htmlFor={`${id}-guests`} className="mb-1.5 block text-sm font-medium">
            {t.guests} <span className="text-(--inv-accent)">*</span>
          </label>
          <select
            id={`${id}-guests`}
            name="guests"
            defaultValue="1"
            aria-invalid={errors.guests ? true : undefined}
            aria-describedby={errors.guests ? `${id}-guests-error` : undefined}
            className={field}
          >
            {Array.from({ length: 10 }, (_, i) => i + 1).map((n) => (
              <option key={n} value={n}>
                {n}
              </option>
            ))}
          </select>
          <ErrorText id={`${id}-guests-error`}>{err("guests")}</ErrorText>
        </div>
      </div>

      <fieldset aria-describedby={errors.attendance ? `${id}-attendance-error` : undefined}>
        <legend className="mb-1.5 text-sm font-medium">
          {t.attendance} <span className="text-(--inv-accent)">*</span>
        </legend>
        <div className="grid grid-cols-2 gap-3">
          {choices.map(({ value, label, icon: Icon }) => (
            <label
              key={value}
              className={cn(
                "flex h-12 cursor-pointer items-center justify-center gap-2 rounded-lg border px-3 text-sm font-medium transition",
                "has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-(--inv-accent)",
                attendance === value
                  ? "border-(--inv-accent) bg-(--inv-accent) text-(--inv-deep)"
                  : "border-white/25 bg-white/5 text-(--inv-on-deep) hover:border-(--inv-accent)/70",
              )}
            >
              <input
                type="radio"
                name="attendance"
                value={value}
                checked={attendance === value}
                onChange={() => setAttendance(value)}
                className="sr-only"
              />
              <Icon aria-hidden className="size-4" />
              {label}
            </label>
          ))}
        </div>
        <ErrorText id={`${id}-attendance-error`}>{err("attendance")}</ErrorText>
      </fieldset>

      {/* Honeypot for bots; hidden from people and assistive tech. */}
      <div aria-hidden className="sr-only">
        <label>
          Website
          <input name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <div className="flex justify-center pt-1">
        <button
          type="submit"
          disabled={status === "submitting"}
          className="inline-flex h-12 w-full max-w-xs items-center justify-center gap-2 rounded-full bg-[linear-gradient(100deg,color-mix(in_oklab,var(--inv-accent)_85%,black),var(--inv-accent),color-mix(in_oklab,var(--inv-accent)_70%,white))] px-6 font-semibold text-(--inv-deep) shadow-[0_12px_30px_-12px_rgb(0_0_0/0.6)] transition hover:brightness-110 active:scale-[0.99] disabled:opacity-70"
        >
          {status === "submitting" ? (
            <Loader2 aria-hidden className="size-4 animate-spin" />
          ) : (
            <Send aria-hidden className="size-4 rtl:-scale-x-100" />
          )}
          {status === "submitting" ? t.sending : t.submit}
        </button>
      </div>
    </form>
  );
}
