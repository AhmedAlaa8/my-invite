import { describe, expect, it } from "vitest";
import { fieldErrors, rsvpSchema } from "@/lib/validation";

const errorsOf = (schema: typeof rsvpSchema, input: unknown) => {
  const result = schema.safeParse(input);
  return result.success ? {} : fieldErrors(result.error);
};

describe("rsvpSchema", () => {
  const base = { designSlug: "ahmed-abeer", name: "Sara", attendance: "attending", guests: "2" };

  it("accepts a valid response and coerces the guest count", () => {
    const parsed = rsvpSchema.parse(base);
    expect(parsed.guests).toBe(2);
    expect(parsed.message).toBe("");
  });

  it("requires a name and an attendance choice", () => {
    expect(errorsOf(rsvpSchema, { ...base, name: "   " })).toMatchObject({ name: "name_required" });
    expect(errorsOf(rsvpSchema, { ...base, attendance: undefined })).toMatchObject({
      attendance: "attendance_required",
    });
  });

  it("requires 1–10 guests only when attending", () => {
    expect(errorsOf(rsvpSchema, { ...base, guests: "0" })).toMatchObject({ guests: "guests_range" });
    expect(errorsOf(rsvpSchema, { ...base, guests: "11" })).toMatchObject({ guests: "guests_range" });
    expect(errorsOf(rsvpSchema, { ...base, guests: "abc" })).toMatchObject({ guests: "guests_range" });
    const declined = rsvpSchema.parse({ ...base, attendance: "not-attending", guests: undefined });
    expect(declined.guests).toBe(0);
  });

  it("limits the message length", () => {
    expect(errorsOf(rsvpSchema, { ...base, message: "x".repeat(501) })).toMatchObject({ message: "message_too_long" });
  });

  it("rejects malformed design slugs", () => {
    expect(errorsOf(rsvpSchema, { ...base, designSlug: "../etc" })).toMatchObject({ designSlug: "design_unknown" });
  });
});
