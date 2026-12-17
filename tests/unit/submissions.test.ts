import { afterEach, describe, expect, it, vi } from "vitest";
import { submitRsvp } from "@/lib/server/submissions";

const rsvp = { designSlug: "ahmed-abeer", name: "Sara", attendance: "attending", guests: 2 };

afterEach(() => {
  vi.unstubAllEnvs();
  vi.unstubAllGlobals();
});

describe("submitRsvp", () => {
  it("reports demo mode — never 'delivered' — when no webhook is configured", async () => {
    vi.stubEnv("RSVP_WEBHOOK_URL", "");
    await expect(submitRsvp(rsvp)).resolves.toEqual({ status: "demo" });
  });

  it("rejects unknown designs and invalid input", async () => {
    await expect(submitRsvp({ ...rsvp, designSlug: "nope" })).resolves.toEqual({
      status: "invalid",
      errors: { designSlug: "design_unknown" },
    });
    const result = await submitRsvp({ ...rsvp, name: "" });
    expect(result.status).toBe("invalid");
  });

  it("delivers to the webhook when configured", async () => {
    vi.stubEnv("RSVP_WEBHOOK_URL", "https://hooks.example.test/rsvp");
    const fetchMock = vi.fn().mockResolvedValue(new Response(null, { status: 204 }));
    vi.stubGlobal("fetch", fetchMock);

    await expect(submitRsvp(rsvp)).resolves.toEqual({ status: "delivered" });
    const [url, init] = fetchMock.mock.calls[0];
    expect(url).toBe("https://hooks.example.test/rsvp");
    expect(JSON.parse(init.body)).toMatchObject({ kind: "rsvp", name: "Sara", guests: 2, designSlug: "ahmed-abeer" });
  });

  it("returns an error (not success) when the webhook fails", async () => {
    vi.stubEnv("RSVP_WEBHOOK_URL", "https://hooks.example.test/rsvp");
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue(new Response(null, { status: 500 })));
    vi.spyOn(console, "error").mockImplementation(() => {});
    await expect(submitRsvp(rsvp)).resolves.toEqual({ status: "error" });
  });

  it("quietly drops honeypot submissions without delivering", async () => {
    vi.stubEnv("RSVP_WEBHOOK_URL", "https://hooks.example.test/rsvp");
    const fetchMock = vi.fn();
    vi.stubGlobal("fetch", fetchMock);
    await expect(submitRsvp({ ...rsvp, website: "spam" })).resolves.toMatchObject({ status: expect.any(String) });
    expect(fetchMock).not.toHaveBeenCalled();
  });
});
