import type { ComponentProps, ReactNode } from "react";
import { cn } from "@/lib/utils";

/**
 * Accessible form building blocks. Each field wires its label, hint and error to the
 * control with `aria-describedby` / `aria-invalid`, so screen readers announce them.
 * Colours come from CSS variables so microsite forms inherit the invitation theme.
 */

const control =
  "block w-full rounded-xl border bg-(--field-bg,white) px-4 py-3 text-base text-(--field-ink,var(--color-espresso)) " +
  "border-(--field-line,var(--color-line)) placeholder:text-(--field-muted,var(--color-muted))/70 " +
  "transition-colors duration-150 hover:border-(--field-accent,var(--color-gold-deep))/60 " +
  "focus:border-(--field-accent,var(--color-gold-deep)) focus:outline-none focus:ring-3 focus:ring-(--field-accent,var(--color-gold-deep))/20 " +
  "aria-invalid:border-[#b42318] aria-invalid:ring-[#b42318]/15";

export function describedBy(id: string, { hint, error }: { hint?: ReactNode; error?: string }) {
  return [hint ? `${id}-hint` : null, error ? `${id}-error` : null].filter(Boolean).join(" ") || undefined;
}

export function Field({
  id,
  label,
  hint,
  error,
  required,
  requiredLabel,
  children,
  className,
}: {
  id: string;
  label: string;
  hint?: ReactNode;
  error?: string;
  required?: boolean;
  requiredLabel?: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("space-y-1.5", className)}>
      <label
        htmlFor={id}
        className="flex items-baseline gap-2 text-sm font-medium text-(--field-ink,var(--color-espresso))"
      >
        {label}
        {required && requiredLabel && (
          <span className="text-xs font-normal text-(--field-muted,var(--color-muted))">({requiredLabel})</span>
        )}
      </label>
      {children}
      {hint && !error && (
        <p id={`${id}-hint`} className="text-xs text-(--field-muted,var(--color-muted))">
          {hint}
        </p>
      )}
      <FieldError id={id} error={error} />
    </div>
  );
}

export function FieldError({ id, error }: { id: string; error?: string }) {
  if (!error) return null;
  return (
    <p id={`${id}-error`} className="flex items-start gap-1.5 text-sm font-medium text-[#b42318]">
      <span aria-hidden>!</span>
      {error}
    </p>
  );
}

export function TextInput({ className, ...props }: ComponentProps<"input">) {
  return <input className={cn(control, "h-12", className)} {...props} />;
}

export function TextArea({ className, ...props }: ComponentProps<"textarea">) {
  return <textarea className={cn(control, "min-h-28 resize-y", className)} {...props} />;
}

export function Select({ className, children, ...props }: ComponentProps<"select">) {
  return (
    <select
      className={cn(
        control,
        "h-12 appearance-none bg-[url('data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%2020%2020%22%20fill=%22%236b5e55%22%3E%3Cpath%20d=%22M5.5%207.5l4.5%204.5%204.5-4.5%22%20stroke=%22%236b5e55%22%20stroke-width=%221.5%22%20fill=%22none%22/%3E%3C/svg%3E')] bg-size-[1.1rem] bg-position-[right_1rem_center] bg-no-repeat pe-10 rtl:bg-position-[left_1rem_center]",
        className,
      )}
      {...props}
    >
      {children}
    </select>
  );
}

/** A radio group rendered as large, touch-friendly choice cards. */
export function ChoiceGroup<T extends string>({
  name,
  legend,
  options,
  value,
  onChange,
  error,
  required,
  requiredLabel,
  columns = 2,
}: {
  name: string;
  legend: string;
  options: { value: T; label: string; icon?: ReactNode }[];
  value: T | "";
  onChange: (value: T) => void;
  error?: string;
  required?: boolean;
  requiredLabel?: string;
  columns?: 2 | 3;
}) {
  const errorId = `${name}-error`;
  return (
    <fieldset aria-describedby={error ? errorId : undefined} aria-invalid={error ? true : undefined}>
      <legend className="mb-2 flex items-baseline gap-2 text-sm font-medium text-(--field-ink,var(--color-espresso))">
        {legend}
        {required && requiredLabel && (
          <span className="text-xs font-normal text-(--field-muted,var(--color-muted))">({requiredLabel})</span>
        )}
      </legend>
      <div className={cn("grid gap-2.5", columns === 3 ? "sm:grid-cols-3" : "sm:grid-cols-2")}>
        {options.map((option) => (
          <label
            key={option.value}
            className={cn(
              "flex min-h-12 cursor-pointer items-center gap-3 rounded-xl border px-4 py-3 text-sm transition-colors",
              "border-(--field-line,var(--color-line)) bg-(--field-bg,white) text-(--field-ink,var(--color-espresso))",
              "hover:border-(--field-accent,var(--color-gold-deep))/60",
              "has-checked:border-(--field-accent,var(--color-gold-deep)) has-checked:ring-2 has-checked:ring-(--field-accent,var(--color-gold-deep))/25",
              "has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-(--field-accent,var(--color-gold-deep))",
            )}
          >
            <input
              type="radio"
              name={name}
              value={option.value}
              checked={value === option.value}
              onChange={() => onChange(option.value)}
              className="size-4 accent-(--field-accent,var(--color-gold-deep))"
            />
            {option.icon}
            <span className="font-medium">{option.label}</span>
          </label>
        ))}
      </div>
      <FieldError id={name} error={error} />
    </fieldset>
  );
}
