import { z } from "zod";

/**
 * Shared request schemas. Used by the client forms for instant feedback and by the
 * Route Handlers as the source of truth. Issue messages are dictionary keys
 * (see `form.errors`), so both languages render the same validation.
 */

export type FormErrorKey =
  | "name_required"
  | "name_too_long"
  | "attendance_required"
  | "guests_range"
  | "message_too_long"
  | "design_unknown"
  | "rsvp_closed";

const slug = z.string().regex(/^[a-z0-9-]{1,64}$/, "design_unknown");

const name = z.string("name_required").trim().min(1, "name_required").max(80, "name_too_long");

/** Honeypot: real people never see or fill this field. */
const honeypot = z.string().max(0).optional().or(z.literal(""));

export const rsvpSchema = z
  .object({
    designSlug: slug,
    name,
    attendance: z.enum(["attending", "not-attending"], "attendance_required"),
    guests: z.coerce.number("guests_range").int("guests_range").optional(),
    message: z.string().trim().max(500, "message_too_long").optional().default(""),
    website: honeypot,
  })
  .superRefine((value, ctx) => {
    if (value.attendance === "attending") {
      const guests = value.guests;
      if (guests === undefined || Number.isNaN(guests) || guests < 1 || guests > 10) {
        ctx.addIssue({ code: "custom", path: ["guests"], message: "guests_range" });
      }
    }
  })
  .transform((value) => ({
    ...value,
    guests: value.attendance === "attending" ? (value.guests ?? 1) : 0,
  }));

export type RsvpInput = z.input<typeof rsvpSchema>;
export type Rsvp = z.output<typeof rsvpSchema>;

/** First error key per field, ready to render next to inputs. */
export function fieldErrors(error: z.ZodError): Record<string, FormErrorKey> {
  const out: Record<string, FormErrorKey> = {};
  for (const issue of error.issues) {
    const field = String(issue.path[0] ?? "form");
    if (!(field in out)) out[field] = issue.message as FormErrorKey;
  }
  return out;
}

/** Shape every form endpoint responds with. */
export type SubmitResponse =
  | { status: "delivered" }
  | { status: "demo" }
  | { status: "invalid"; errors: Record<string, FormErrorKey> }
  | { status: "error" };
