import { z } from "zod";
import type { Locale } from "@/types";
import type { RsvpErrorKey } from "@/types/garden-arch";

/**
 * RSVP for sample invitations built on the Garden Arch template. Nothing is sent anywhere: a valid response is kept
 * in this browser's localStorage under a demo-only key, so demo RSVPs can never reach a
 * real couple or mix with real invitation records.
 */

export const demoRsvpSchema = z
  .object({
    name: z.string("name_required").trim().min(1, "name_required").min(2, "name_too_short").max(80, "name_too_long"),
    attendance: z.enum(["attending", "not-attending"], "attendance_required"),
    guests: z.coerce.number("guests_range").int("guests_range").min(1, "guests_range").max(10, "guests_range"),
  })
  .transform((value) => ({ ...value, guests: value.attendance === "attending" ? value.guests : 0 }));

export type DemoRsvp = z.output<typeof demoRsvpSchema>;

/** First error key per field. */
export function demoRsvpErrors(error: z.ZodError): Partial<Record<keyof DemoRsvp, RsvpErrorKey>> {
  const out: Partial<Record<keyof DemoRsvp, RsvpErrorKey>> = {};
  for (const issue of error.issues) {
    const field = issue.path[0] as keyof DemoRsvp;
    if (!(field in out)) out[field] = issue.message as RsvpErrorKey;
  }
  return out;
}

export const demoRsvpStorageKey = (slug: string) => `my-invite:demo-rsvp:${slug}`;

/** Append a response to this device's demo list. Throws when storage is unavailable. */
export function saveDemoRsvp(slug: string, rsvp: DemoRsvp, storage: Storage = window.localStorage) {
  const key = demoRsvpStorageKey(slug);
  let list: unknown = [];
  try {
    list = JSON.parse(storage.getItem(key) ?? "[]");
  } catch {
    // A corrupted demo list is simply replaced.
  }
  const next = [...(Array.isArray(list) ? list : []), { ...rsvp, at: new Date().toISOString() }];
  storage.setItem(key, JSON.stringify(next.slice(-50)));
}

/** "شخص واحد" / "شخصان" / "3 أشخاص" / "10 أشخاص" — Arabic number agreement for 1–10. */
export function arabicGuests(count: number): string {
  if (count === 1) return "شخص واحد";
  if (count === 2) return "شخصان";
  return `${count} أشخاص`;
}

/** A guest count in the invitation's language: "شخصان" / "2 guests". */
export function guestsLabel(count: number, locale: Locale): string {
  if (locale === "ar") return arabicGuests(count);
  return count === 1 ? "1 guest" : `${count} guests`;
}
