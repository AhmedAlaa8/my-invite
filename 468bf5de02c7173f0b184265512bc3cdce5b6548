import { readJson, submitResponse } from "@/lib/server/http";
import { submitRsvp } from "@/lib/server/submissions";

/** POST /api/rsvp — validate an RSVP and deliver it (or report demo mode). */
export async function POST(request: Request) {
  const read = await readJson(request);
  if ("response" in read) return read.response;
  return submitResponse(await submitRsvp(read.body));
}
