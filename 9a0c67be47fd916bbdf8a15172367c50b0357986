import type { EventDetails, Locale } from "@/types";

const DAY_MS = 86_400_000;

/** True for a real calendar date in YYYY-MM-DD form (rejects 2026-02-30 etc.). */
export function isRealDate(value: string): boolean {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value);
  if (!match) return false;
  const [, y, m, d] = match.map(Number);
  const date = new Date(Date.UTC(y, m - 1, d));
  return date.getUTCFullYear() === y && date.getUTCMonth() === m - 1 && date.getUTCDate() === d;
}

/** 0 = Sunday … 6 = Saturday, independent of the machine's time zone. */
export function weekdayOf(date: string): number {
  const [y, m, d] = date.split("-").map(Number);
  return new Date(Date.UTC(y, m - 1, d)).getUTCDay();
}

const ARABIC_WEEKDAYS: Record<string, number> = {
  الأحد: 0,
  الاثنين: 1,
  الإثنين: 1,
  الثلاثاء: 2,
  الأربعاء: 3,
  الخميس: 4,
  الجمعة: 5,
  السبت: 6,
};

/** Read a printed weekday such as "يوم الجمعة" or "Friday". */
export function parsePrintedWeekday(printed: string): number | undefined {
  const clean = printed.replace(/^يوم\s+/, "").trim();
  if (clean in ARABIC_WEEKDAYS) return ARABIC_WEEKDAYS[clean];
  const english = ["sunday", "monday", "tuesday", "wednesday", "thursday", "friday", "saturday"];
  const index = english.indexOf(clean.toLowerCase());
  return index === -1 ? undefined : index;
}

/** How far `timeZone` is ahead of UTC at a given instant (DST-aware via Intl). */
function zoneOffsetMs(utcMs: number, timeZone: string): number {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone,
    hourCycle: "h23",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  }).formatToParts(new Date(utcMs));
  const v = Object.fromEntries(parts.map((p) => [p.type, Number(p.value)]));
  return Date.UTC(v.year, v.month - 1, v.day, v.hour, v.minute, v.second) - utcMs;
}

/** A wall-clock date + time at the venue → epoch milliseconds. */
export function zonedInstant(date: string, time: string, timeZone: string): number {
  const [y, m, d] = date.split("-").map(Number);
  const [hh, mm] = time.split(":").map(Number);
  const asUtc = Date.UTC(y, m - 1, d, hh, mm);
  // Two passes settle the offset across DST transitions.
  let instant = asUtc - zoneOffsetMs(asUtc, timeZone);
  instant = asUtc - zoneOffsetMs(instant, timeZone);
  return instant;
}

export interface CountdownTarget {
  /** Epoch ms of the moment being counted down to. */
  at: number;
  /** `time` counts to the first event time; `day` counts to the start of the wedding day. */
  mode: "time" | "day";
}

/**
 * The countdown target for an event, or undefined when no countdown should be shown.
 * A time is only used when it is confirmed, or when the whole event is labelled sample.
 */
export function countdownTarget(event: EventDetails): CountdownTarget | undefined {
  if (!event.date || !event.timeZone || !isRealDate(event.date)) return undefined;
  const firstTime = event.times?.find((t) => t.at)?.at;
  const useTime = !!firstTime && (event.status === "sample" || event.timeConfirmed === true);
  return {
    at: zonedInstant(event.date, useTime ? firstTime : "00:00", event.timeZone),
    mode: useTime ? "time" : "day",
  };
}

export interface Remaining {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  done: boolean;
}

export function remainingUntil(target: number, now: number): Remaining {
  const diff = Math.max(0, target - now);
  return {
    days: Math.floor(diff / DAY_MS),
    hours: Math.floor((diff % DAY_MS) / 3_600_000),
    minutes: Math.floor((diff % 3_600_000) / 60_000),
    seconds: Math.floor((diff % 60_000) / 1000),
    done: diff === 0,
  };
}

const ARABIC_DATE = new Intl.DateTimeFormat("ar-EG-u-nu-latn", {
  day: "numeric",
  month: "long",
  year: "numeric",
  timeZone: "UTC",
});
const ARABIC_WEEKDAY = new Intl.DateTimeFormat("ar-EG", { weekday: "long", timeZone: "UTC" });
const ENGLISH_DATE = new Intl.DateTimeFormat("en-GB", {
  day: "numeric",
  month: "long",
  year: "numeric",
  timeZone: "UTC",
});
const ENGLISH_WEEKDAY = new Intl.DateTimeFormat("en-GB", { weekday: "long", timeZone: "UTC" });

/** "2026-09-25" → { weekday: "الجمعة", date: "25 سبتمبر 2026" } (Western digits, as printed on the designs). */
export function arabicPrintedDate(date: string): { weekday: string; date: string } {
  return printedDate(date, "ar");
}

/** "2026-09-25" → ar { "الجمعة", "25 سبتمبر 2026" } · en { "Friday", "25 September 2026" }. */
export function printedDate(date: string, locale: Locale): { weekday: string; date: string } {
  const [y, m, d] = date.split("-").map(Number);
  const instant = new Date(Date.UTC(y, m - 1, d));
  const [weekday, full] = locale === "ar" ? [ARABIC_WEEKDAY, ARABIC_DATE] : [ENGLISH_WEEKDAY, ENGLISH_DATE];
  return { weekday: weekday.format(instant), date: full.format(instant) };
}

/** "19:00" → ar "الساعة 7:00 مساءً" · en "7:00 PM". */
export function printedTime(time: string, locale: Locale): string {
  const [hh, mm] = time.split(":").map(Number);
  const clock = `${hh % 12 || 12}:${String(mm).padStart(2, "0")}`;
  if (locale === "en") return `${clock} ${hh < 12 ? "AM" : "PM"}`;
  return `الساعة ${clock} ${hh < 12 ? "صباحًا" : "مساءً"}`;
}
