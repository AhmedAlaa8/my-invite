import type { FormErrorKey, SubmitResponse } from "@/lib/validation";

export type SubmitOutcome = SubmitResponse | { status: "network" };

/** POST JSON to one of our form endpoints and normalise every failure mode. */
export async function postForm(url: string, body: unknown): Promise<SubmitOutcome> {
  let response: Response;
  try {
    response = await fetch(url, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(body),
    });
  } catch {
    return { status: "network" };
  }
  try {
    const data = (await response.json()) as SubmitResponse;
    if (data && typeof data.status === "string") return data;
  } catch {
    // fall through
  }
  return { status: "error" };
}

/** Focus the first field with an error so keyboard and screen-reader users land on it. */
export function focusFirstError(form: HTMLFormElement | null, errors: Record<string, FormErrorKey>) {
  const first = Object.keys(errors)[0];
  if (!form || !first) return;
  const el = form.querySelector<HTMLElement>(`[name="${first}"]`);
  el?.focus();
}
