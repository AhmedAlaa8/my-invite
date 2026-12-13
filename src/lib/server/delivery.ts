import "server-only";

/**
 * Where validated submissions go. There is no database in this project, so delivery
 * is a webhook (Zapier/Make/Apps Script/your own API). Without a configured URL the
 * site runs in demo mode and reports that honestly — it never claims a send.
 */
export type DeliveryKind = "rsvp";

const ENV: Record<DeliveryKind, string> = {
  rsvp: "RSVP_WEBHOOK_URL",
};

export type DeliveryResult = { delivered: true } | { delivered: false; reason: "not-configured" };

export class DeliveryError extends Error {}

export function isDeliveryConfigured(kind: DeliveryKind): boolean {
  return !!process.env[ENV[kind]];
}

export async function deliver(kind: DeliveryKind, payload: Record<string, unknown>): Promise<DeliveryResult> {
  const url = process.env[ENV[kind]];
  if (!url) return { delivered: false, reason: "not-configured" };

  const headers: Record<string, string> = { "content-type": "application/json" };
  const secret = process.env.WEBHOOK_SECRET;
  if (secret) headers.authorization = `Bearer ${secret}`;

  let response: Response;
  try {
    response = await fetch(url, {
      method: "POST",
      headers,
      body: JSON.stringify({ kind, receivedAt: new Date().toISOString(), ...payload }),
      signal: AbortSignal.timeout(8000),
      cache: "no-store",
    });
  } catch (cause) {
    throw new DeliveryError(`${kind} webhook unreachable`, { cause });
  }
  if (!response.ok) {
    throw new DeliveryError(`${kind} webhook responded ${response.status}`);
  }
  return { delivered: true };
}
