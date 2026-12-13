import { describe, expect, it } from "vitest";
import { getInvitation } from "@/data/designs";
import {
  countdownTarget,
  isRealDate,
  parsePrintedWeekday,
  remainingUntil,
  weekdayOf,
  zonedInstant,
} from "@/lib/event-time";

describe("dates", () => {
  it("accepts real dates and rejects impossible ones", () => {
    expect(isRealDate("2027-07-30")).toBe(true);
    expect(isRealDate("2026-02-30")).toBe(false);
    expect(isRealDate("2026-12-236")).toBe(false);
    expect(isRealDate("30 يوليو 2027")).toBe(false);
  });

  it("knows the weekday of a date and reads printed weekdays", () => {
    expect(weekdayOf("2027-07-30")).toBe(5); // Friday
    expect(weekdayOf("2026-12-26")).toBe(6); // Saturday — why Mahmoud & Sara has no countdown
    expect(parsePrintedWeekday("يوم الجمعة")).toBe(5);
    expect(parsePrintedWeekday("الخميس")).toBe(4);
    expect(parsePrintedWeekday("Friday")).toBe(5);
    expect(parsePrintedWeekday("someday")).toBeUndefined();
  });
});

describe("venue-clock instants", () => {
  it("handles Cairo summer time (UTC+3 in July 2027)", () => {
    expect(new Date(zonedInstant("2027-07-30", "00:00", "Africa/Cairo")).toISOString()).toBe(
      "2027-07-29T21:00:00.000Z",
    );
  });

  it("handles Riyadh (UTC+3, no DST)", () => {
    expect(new Date(zonedInstant("2027-01-08", "20:00", "Asia/Riyadh")).toISOString()).toBe("2027-01-08T17:00:00.000Z");
  });
});

describe("countdownTarget", () => {
  it("counts to the start of the day when the time is unconfirmed", () => {
    const target = countdownTarget(getInvitation("ahmed-abeer")!.event);
    expect(target?.mode).toBe("day");
    expect(new Date(target!.at).toISOString()).toBe("2027-07-29T21:00:00.000Z");
  });

  it("uses the printed time for clearly labelled sample events", () => {
    const target = countdownTarget(getInvitation("omar-nada")!.event);
    expect(target?.mode).toBe("time");
    expect(new Date(target!.at).toISOString()).toBe("2027-01-08T17:00:00.000Z");
  });

  it("shows no countdown without a valid configured date", () => {
    expect(countdownTarget(getInvitation("mahmoud-sara")!.event)).toBeUndefined();
    expect(countdownTarget(getInvitation("adam-sarah")!.event)).toBeUndefined();
  });

  it("uses a confirmed time when one exists", () => {
    const target = countdownTarget({
      status: "confirmed",
      date: "2027-07-30",
      timeZone: "Africa/Cairo",
      timeConfirmed: true,
      times: [{ label: "Reception", display: "8 PM", at: "20:00" }],
    });
    expect(new Date(target!.at).toISOString()).toBe("2027-07-30T17:00:00.000Z");
  });
});

describe("remainingUntil", () => {
  it("splits the remaining time into units", () => {
    const now = Date.UTC(2027, 0, 1);
    const target = now + 2 * 86_400_000 + 3 * 3_600_000 + 4 * 60_000 + 5_000;
    expect(remainingUntil(target, now)).toEqual({ days: 2, hours: 3, minutes: 4, seconds: 5, done: false });
  });

  it("reports a passed date instead of negative numbers", () => {
    expect(remainingUntil(0, 1000)).toEqual({ days: 0, hours: 0, minutes: 0, seconds: 0, done: true });
  });
});
