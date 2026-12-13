import { act, render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import type { ImgHTMLAttributes } from "react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { gardenArchCopy } from "@/components/invitations/garden-arch/copy";
import { CountdownTimer } from "@/components/invitations/garden-arch/countdown-timer";
import { GardenArchSite } from "@/components/invitations/garden-arch/garden-arch-site";
import { gardenArchMetadata } from "@/components/invitations/garden-arch/metadata";
import { RsvpForm } from "@/components/invitations/garden-arch/rsvp-form";
import { khaledLayla, yousefMaryam } from "@/data/garden-arch-invitations";
import { createInvitation } from "@/data/templates";
import { arabicGuests, demoRsvpStorageKey, guestsLabel } from "@/lib/demo-rsvp";
import { arabicPrintedDate, printedDate, printedTime, zonedInstant } from "@/lib/event-time";

vi.mock("next/image", () => ({
  default: ({
    fill,
    preload,
    placeholder,
    blurDataURL,
    ...props
  }: ImgHTMLAttributes<HTMLImageElement> & Record<string, unknown>) => (
    // eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text -- test stand-in for next/image
    <img
      {...props}
      data-fill={String(!!fill)}
      data-preload={String(!!preload)}
      data-placeholder={String(placeholder)}
      data-blur={String(!!blurDataURL)}
    />
  ),
}));

const ar = gardenArchCopy.ar;
const en = gardenArchCopy.en;
const { event } = yousefMaryam;

describe("Garden Arch dates, times and counts", () => {
  it("prints dates as on the design, and the Yousef & Maryam date is a Friday", () => {
    expect(arabicPrintedDate("2026-09-25")).toEqual({ weekday: "الجمعة", date: "25 سبتمبر 2026" });
    expect(printedDate(event.date, "ar").weekday).toBe("الجمعة");
    expect(printedDate(event.date, "en")).toEqual({ weekday: "Friday", date: "25 June 2027" });
  });

  it("prints times in each language", () => {
    expect(printedTime("19:00", "ar")).toBe("الساعة 7:00 مساءً");
    expect(printedTime("19:00", "en")).toBe("7:00 PM");
    expect(printedTime("09:30", "en")).toBe("9:30 AM");
    expect(printedTime("00:15", "ar")).toBe("الساعة 12:15 صباحًا");
  });

  it("agrees guest counts in each language", () => {
    expect([1, 2, 3, 10].map(arabicGuests)).toEqual(["شخص واحد", "شخصان", "3 أشخاص", "10 أشخاص"]);
    expect([1, 2, 10].map((n) => guestsLabel(n, "en"))).toEqual(["1 guest", "2 guests", "10 guests"]);
  });
});

describe("CountdownTimer", () => {
  afterEach(() => vi.useRealTimers());

  const target = zonedInstant(event.date, event.time, event.timeZone);
  // 193 days, 8 h, 27 min, 14 s before the party — the values shown on the reference design.
  const before = (((193 * 24 + 8) * 60 + 27) * 60 + 14) * 1000;
  const values = () =>
    within(screen.getByRole("timer"))
      .getAllByText(/^\d+$/)
      .map((el) => el.textContent);

  it("counts down every second, seconds first in Arabic reading order", () => {
    vi.useFakeTimers({ toFake: ["setInterval", "clearInterval", "Date"] });
    vi.setSystemTime(target - before);
    render(<CountdownTimer target={target} labels={ar.countdown} passed={ar.countdownPassed.sample} locale="ar" />);
    expect(values()).toEqual(["14", "27", "08", "193"]);
    act(() => vi.advanceTimersByTime(1000));
    expect(values()).toEqual(["13", "27", "08", "193"]);
  });

  it("keeps days on the left in English (days first in reading order)", () => {
    vi.useFakeTimers({ toFake: ["setInterval", "clearInterval", "Date"] });
    vi.setSystemTime(target - before);
    render(<CountdownTimer target={target} labels={en.countdown} passed={en.countdownPassed.sample} locale="en" />);
    expect(values()).toEqual(["193", "08", "27", "14"]);
    expect(screen.getByText("Days")).toBeInTheDocument();
  });

  it("says so once the date has passed", () => {
    vi.useFakeTimers({ toFake: ["setInterval", "clearInterval", "Date"] });
    vi.setSystemTime(Date.UTC(2027, 0, 1));
    render(
      <CountdownTimer
        target={Date.UTC(2026, 8, 25)}
        labels={ar.countdown}
        passed={ar.countdownPassed.sample}
        locale="ar"
      />,
    );
    expect(screen.getByText(ar.countdownPassed.sample)).toBeInTheDocument();
  });
});

describe("RsvpForm (sample)", () => {
  afterEach(() => window.localStorage.clear());
  const copy = ar.rsvp;

  it("shows inline errors, focuses the name and saves nothing", async () => {
    const user = userEvent.setup();
    render(<RsvpForm slug="yousef-maryam" copy={copy} locale="ar" />);
    await user.click(screen.getByRole("button", { name: copy.submit }));

    expect(screen.getByText(copy.errors.name_required)).toBeInTheDocument();
    expect(screen.getByText(copy.errors.attendance_required)).toBeInTheDocument();
    expect(screen.getByLabelText(new RegExp(copy.name))).toHaveFocus();
    expect(window.localStorage.getItem(demoRsvpStorageKey("yousef-maryam"))).toBeNull();
  });

  it("offers 1–10 guests", () => {
    render(<RsvpForm slug="yousef-maryam" copy={copy} locale="ar" />);
    const select = screen.getByLabelText(new RegExp(copy.guests));
    expect(select).toHaveValue("1");
    expect(select.querySelectorAll("option")).toHaveLength(10);
  });

  it("shows a loading state, blocks double submits and stores the reply on this device only", async () => {
    const fetchMock = vi.fn();
    vi.stubGlobal("fetch", fetchMock);
    const user = userEvent.setup();
    render(<RsvpForm slug="yousef-maryam" copy={copy} locale="ar" />);

    await user.type(screen.getByLabelText(new RegExp(copy.name)), "سارة أحمد");
    await user.selectOptions(screen.getByLabelText(new RegExp(copy.guests)), "3");
    await user.click(screen.getByText(copy.yes));
    await user.click(screen.getByRole("button", { name: copy.submit }));

    expect(screen.getByRole("button", { name: copy.submitting })).toBeDisabled();
    expect(await screen.findByText(copy.successTitle, {}, { timeout: 2000 })).toBeInTheDocument();
    expect(screen.getByText(/3 أشخاص/)).toBeInTheDocument();

    const saved = JSON.parse(window.localStorage.getItem(demoRsvpStorageKey("yousef-maryam")) ?? "[]");
    expect(saved).toHaveLength(1);
    expect(saved[0]).toMatchObject({ name: "سارة أحمد", attendance: "attending", guests: 3 });
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("speaks English on the English invitation", async () => {
    const user = userEvent.setup();
    render(<RsvpForm slug="khaled-layla" copy={en.rsvp} locale="en" />);
    await user.type(screen.getByLabelText(/Full name/), "Sara Ahmed");
    await user.selectOptions(screen.getByLabelText(/Number of guests/), "2");
    await user.click(screen.getByText(en.rsvp.yes));
    await user.click(screen.getByRole("button", { name: en.rsvp.submit }));
    expect(await screen.findByText(en.rsvp.successTitle, {}, { timeout: 2000 })).toBeInTheDocument();
    expect(screen.getByText("Thank you, Sara Ahmed — we've noted 2 guests.")).toBeInTheDocument();
  });

  it("reports when the device can't store the reply", async () => {
    vi.spyOn(Storage.prototype, "setItem").mockImplementation(() => {
      throw new Error("quota");
    });
    const user = userEvent.setup();
    render(<RsvpForm slug="yousef-maryam" copy={copy} locale="ar" />);
    await user.type(screen.getByLabelText(new RegExp(copy.name)), "سارة");
    await user.click(screen.getByText(copy.no));
    await user.click(screen.getByRole("button", { name: copy.submit }));
    expect(await screen.findByText(copy.saveFailed, {}, { timeout: 2000 })).toBeInTheDocument();
  });
});

describe("GardenArchSite — one template, any couple, both languages", () => {
  it("renders the approved Yousef & Maryam invitation in Arabic", () => {
    render(<GardenArchSite invitation={yousefMaryam} locale="ar" />);
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("يوسف و مريم");
    expect(screen.getByText("الجمعة")).toBeInTheDocument();
    expect(screen.getByText("25 يونيو 2027")).toBeInTheDocument();
    expect(screen.getByText("الساعة 7:00 مساءً")).toBeInTheDocument();
    expect(screen.getAllByText("قاعة رويا").length).toBeGreaterThan(0);
    expect(screen.getAllByText("(تجريبي)").length).toBeGreaterThan(0);
    expect(screen.getByRole("navigation", { name: ar.navLabel })).toBeInTheDocument();
  });

  it("renders the same design in English with English wording, not translated labels", () => {
    render(<GardenArchSite invitation={yousefMaryam} locale="en" />);
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("Yousef & Maryam");
    expect(screen.getByText("Friday")).toBeInTheDocument();
    expect(screen.getByText("25 June 2027")).toBeInTheDocument();
    expect(screen.getByText("7:00 PM")).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Kindly RSVP" })).toBeInTheDocument();
    expect(document.body.textContent).not.toMatch(/[؀-ۿ]/);
  });

  it("renders another couple from config alone", () => {
    render(<GardenArchSite invitation={khaledLayla} locale="ar" />);
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("خالد و ليلى");
    expect(screen.getByText("الخميس")).toBeInTheDocument();
    expect(screen.getAllByText("قاعة الياسمين").length).toBeGreaterThan(0);
    expect(document.body.textContent).not.toContain("يوسف");
    expect(screen.getByRole("link", { name: "خالد و ليلى" })).toHaveTextContent("خ & ل");
  });

  it("drops sections the config turns off", () => {
    const quiet = { ...khaledLayla, countdown: { enabled: false }, rsvp: { enabled: false } };
    render(<GardenArchSite invitation={quiet} locale="en" />);
    expect(screen.queryByRole("timer")).toBeNull();
    expect(screen.queryByRole("heading", { name: "Kindly RSVP" })).toBeNull();
    expect(screen.queryByRole("link", { name: /RSVP/ })).toBeNull();
  });

  it("hides sample labels on a confirmed invitation", () => {
    const confirmed = { ...khaledLayla, status: "confirmed" as const, rsvp: { enabled: false } };
    render(<GardenArchSite invitation={confirmed} locale="en" />);
    expect(screen.queryByText("(sample)")).toBeNull();
    expect(screen.getByText(en.countdownLabel.confirmed)).toBeInTheDocument();
  });

  it("titles each page in its language, marked as a sample", () => {
    expect(gardenArchMetadata(yousefMaryam, "ar").title).toEqual({ absolute: "دعوة زفاف يوسف ومريم | دعوة تجريبية" });
    expect(gardenArchMetadata(khaledLayla, "en").title).toEqual({
      absolute: "Khaled & Layla — Wedding Invitation | Sample invitation",
    });
  });
});

describe("new invitations", () => {
  it("start on the default (Soft Romantic) template with its defaults", () => {
    const fresh = createInvitation({
      slug: "test-couple",
      couple: { ar: { first: "سالم", second: "هند" }, en: { first: "Salem", second: "Hind" } },
      event: { date: "2028-01-06", time: "20:00", timeZone: "Asia/Riyadh" },
      venue: { name: { ar: "قاعة", en: "Hall" }, city: { ar: "جدة", en: "Jeddah" }, mapUrl: "https://example.com" },
    });
    expect(fresh).toMatchObject({
      template: "soft-romantic",
      status: "sample",
      languages: ["ar", "en"],
      countdown: { enabled: true },
      rsvp: { enabled: true },
    });
  });

  it("never move the approved design off its Garden Arch template", () => {
    expect(yousefMaryam.template).toBe("garden-arch");
    expect(khaledLayla.template).toBe("garden-arch");
  });
});
