import "server-only";
import type { SubmitResponse } from "@/lib/validation";

const MAX_BODY_BYTES = 16 * 1024;

/** Read a small JSON body, or return the error response to send instead. */
export async function readJson(request: Request): Promise<{ body: unknown } | { response: Response }> {
  if (!request.headers.get("content-type")?.includes("application/json")) {
    return { response: Response.json({ status: "error" }, { status: 415 }) };
  }
  const text = await request.text();
  if (new TextEncoder().encode(text).length > MAX_BODY_BYTES) {
    return { response: Response.json({ status: "error" }, { status: 413 }) };
  }
  try {
    return { body: JSON.parse(text) };
  } catch {
    return { response: Response.json({ status: "error" }, { status: 400 }) };
  }
}

const STATUS: Record<SubmitResponse["status"], number> = {
  delivered: 200,
  demo: 200,
  invalid: 422,
  error: 502,
};

export function submitResponse(result: SubmitResponse): Response {
  return Response.json(result, {
    status: STATUS[result.status],
    headers: { "cache-control": "no-store" },
  });
}
