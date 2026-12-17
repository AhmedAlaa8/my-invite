import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import type { ImgHTMLAttributes } from "react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { softRomanticCopy } from "@/components/invitations/soft-romantic/copy";
import { SoftRomanticSite } from "@/components/invitations/soft-romantic/soft-romantic-site";
import { templateMetadata } from "@/components/invitations/template-site";
import { rayanLama } from "@/data/soft-romantic-invitations";
import { createInvitation } from "@/data/templates";
import { demoRsvpStorageKey } from "@/lib/demo-rsvp";

vi.mock("next/image", () => ({
  default: ({
    fill,
    preload,
    placeholder,
    blurDataURL,
    fetchPriority,
    ...props
  }: ImgHTMLAttributes<HTMLImageElement> & Record<string, unknown>) => (
    // eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text -- test stand-in for next/image
    <img
      {...props}
      data-fill={String(!!fill)}
      data-preload={String(!!preload)}
      data-placeholder={String(placeholder)}
      data-blur={String(!!blurDataURL)}
      data-priority={String(fetchPriority)}
    />
  ),
}));

const ar = softRomanticCopy.ar;
const en = softRomanticCopy.en;

describe("SoftRomanticSite — the default template, any couple, both languages", () => {
  afterEach(() => window.localStorage.clear());

  it("renders the sample couple in Arabic with every section and sample labels", () => {
    render(<SoftRomanticSite invitation={rayanLama} locale="ar" />);
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("ريان و لمى");
    for (const id of ["home", "details", "venue", "rsvp"]) expect(document.getElementById(id)).not.toBeNull();
    expect(screen.getByRole("timer")).toBeInTheDocument();
    expect(screen.getByText(ar.countdownLabel.sample)).toBeInTheDocument();
    expect(screen.getAllByText(ar.details.sampleMasc).length).toBeGreaterThan(0);
    expect(screen.getByRole("link", { name: ar.mapButton })).toHaveAttribute("href", rayanLama.venue.mapUrl);
    // Florals are decoration only.
    for (const img of document.querySelectorAll("img")) expect(img).toHaveAttribute("alt", "");
  });

  it("renders the same design in English with its own wording", () => {
    render(<SoftRomanticSite invitation={rayanLama} locale="en" />);
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("Rayan & Lama");
    expect(screen.getByText(en.eyebrow)).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: en.rsvp.heading })).toBeInTheDocument();
  });

  it("renders a new couple from config alone, with their own invitation text", () => {
    const couple = createInvitation({
      slug: "test-couple",
      couple: { ar: { first: "سالم", second: "هند" }, en: { first: "Salem", second: "Hind" } },
      event: { date: "2028-01-06", time: "20:00", timeZone: "Asia/Riyadh" },
      venue: { name: { ar: "قاعة", en: "Hall" }, city: { ar: "جدة", en: "Jeddah" }, mapUrl: "https://example.com" },
      message: { ar: ["سطر أول خاص", "سطر ثانٍ خاص"] },
      rsvp: { enabled: false },
    });
    expect(couple.template).toBe("soft-romantic");
    render(<SoftRomanticSite invitation={{ ...couple, template: "soft-romantic" }} locale="ar" />);
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("سالم و هند");
    expect(screen.getByText(/سطر أول خاص/)).toBeInTheDocument();
    expect(document.getElementById("rsvp")).toBeNull();
    expect(screen.queryByRole("link", { name: /تأكيد الحضور/ })).toBeNull();
  });

  it("validates the RSVP and keeps the demo reply on this device", async () => {
    const user = userEvent.setup();
    render(<SoftRomanticSite invitation={rayanLama} locale="ar" />);
    const form = within(document.getElementById("rsvp")!);
    await user.click(form.getByRole("button", { name: ar.rsvp.submit }));
    expect(form.getByText(ar.rsvp.errors.name_required)).toBeInTheDocument();
    expect(window.localStorage.getItem(demoRsvpStorageKey("rayan-lama"))).toBeNull();

    await user.type(form.getByLabelText(new RegExp(ar.rsvp.name)), "نورة سالم");
    await user.click(form.getByText(ar.rsvp.yes));
    await user.click(form.getByRole("button", { name: ar.rsvp.submit }));
    expect(await form.findByText(ar.rsvp.successTitle, {}, { timeout: 2000 })).toBeInTheDocument();
    expect(JSON.parse(window.localStorage.getItem(demoRsvpStorageKey("rayan-lama")) ?? "[]")).toHaveLength(1);
  });

  it("titles the page as a sample in each language", () => {
    expect(templateMetadata(rayanLama, "ar").title).toEqual({ absolute: "دعوة زفاف ريان ولمى | دعوة تجريبية" });
    expect(templateMetadata(rayanLama, "en").title).toEqual({
      absolute: "Rayan & Lama — Wedding Invitation | Sample invitation",
    });
  });
});
