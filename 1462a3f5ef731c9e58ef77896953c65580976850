import "server-only";
import { getInvitation } from "@/data/designs";
import { fieldErrors, rsvpSchema, type SubmitResponse } from "@/lib/validation";
import { deliver, DeliveryError } from "./delivery";

/** Business logic for RSVP submissions — independent of HTTP. */

export async function submitRsvp(body: unknown): Promise<SubmitResponse> {
  const parsed = rsvpSchema.safeParse(body);
  if (!parsed.success) return { status: "invalid", errors: fieldErrors(parsed.error) };

  const { website, ...rsvp } = parsed.data;
  const design = getInvitation(rsvp.designSlug);
  if (!design) return { status: "invalid", errors: { designSlug: "design_unknown" } };
  if (!design.invitation.rsvp.enabled) return { status: "invalid", errors: { form: "rsvp_closed" } };
  if (website) return { status: "demo" }; // bot: accept quietly, never deliver

  return send("rsvp", { ...rsvp, design: design.title.en, sample: design.event.status === "sample" });
}

async function send(kind: "rsvp", payload: Record<string, unknown>): Promise<SubmitResponse> {
  try {
    const result = await deliver(kind, payload);
    return result.delivered ? { status: "delivered" } : { status: "demo" };
  } catch (error) {
    if (error instanceof DeliveryError) {
      console.error(`[${kind}] delivery failed:`, error.message);
      return { status: "error" };
    }
    throw error;
  }
}
