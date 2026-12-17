import { CalendarDays, Clock, MapPin, type LucideIcon } from "lucide-react";
import { printedDate, printedTime } from "@/lib/event-time";
import { cn } from "@/lib/utils";
import type { Locale } from "@/types";
import { Flourish } from "./ornaments";
import { typography, type GardenArchView } from "./view";

/** A heading flanked by arrow-and-sprig flourishes pointing at it. */
export function OrnateHeading({
  id,
  children,
  tone = "dark",
  locale,
  className,
}: {
  id: string;
  children: React.ReactNode;
  tone?: "dark" | "light";
  locale: Locale;
  className?: string;
}) {
  return (
    <div className={cn("flex items-center justify-center gap-3 md:gap-4", className)}>
      <Flourish flip className="w-14 shrink-0 text-(--ym-gold-muted) md:w-20" />
      <h2
        id={id}
        className={cn(
          "leading-tight",
          typography[locale].heading,
          tone === "dark" ? "text-(--ym-forest)" : "text-(--ym-ivory)",
        )}
      >
        {children}
      </h2>
      <Flourish className="w-14 shrink-0 text-(--ym-gold-muted) md:w-20" />
    </div>
  );
}

function Detail({
  icon: Icon,
  label,
  sample,
  value,
  sub,
}: {
  icon: LucideIcon;
  label: string;
  /** "(تجريبي)" after the label on sample invitations. */
  sample?: string;
  value: string;
  sub?: string;
}) {
  return (
    <div className="flex flex-col items-center px-1.5 py-1 text-center">
      <Icon className="size-7 text-(--ym-gold-muted) md:size-8" strokeWidth={1.5} aria-hidden="true" />
      <p className="mt-3 text-[0.82rem] font-bold text-(--ym-ink)/90 md:text-[0.98rem]">
        {label} {sample && <span className="font-normal text-(--ym-gold-text)">{sample}</span>}
      </p>
      <p className="mt-2 text-[0.88rem] leading-snug font-bold text-(--ym-green) min-[375px]:whitespace-nowrap min-[400px]:text-[0.98rem] sm:text-[1.05rem] md:text-[1.35rem]">
        {value}
      </p>
      {sub && <p className="mt-1 text-[0.8rem] text-(--ym-gold-text) md:text-[0.95rem]">{sub}</p>}
    </div>
  );
}

/** "تفاصيل الحفل": time, date and venue in three columns split by thin gold rules. */
export function WeddingDetails({ view }: { view: GardenArchView }) {
  const { invitation, copy, locale, sample } = view;
  const { event, venue } = invitation;
  const labels = copy.details;
  const printed = printedDate(event.date, locale);

  return (
    <section id="details" aria-labelledby="ym-details" className="px-3 pt-4 pb-9 md:pt-6 md:pb-12">
      <OrnateHeading id="ym-details" locale={locale}>
        {labels.heading}
      </OrnateHeading>
      <div className="mx-auto mt-6 grid max-w-[54rem] grid-cols-3 divide-x divide-(--ym-gold)/55 md:mt-8">
        <Detail
          icon={Clock}
          label={labels.time}
          sample={sample ? labels.sampleMasc : undefined}
          value={printedTime(event.time, locale)}
        />
        <Detail
          icon={CalendarDays}
          label={labels.date}
          sample={sample ? labels.sampleMasc : undefined}
          value={printed.weekday}
          sub={printed.date}
        />
        <Detail
          icon={MapPin}
          label={labels.venue}
          sample={sample ? labels.sampleFem : undefined}
          value={venue.name[locale]}
          sub={venue.city[locale]}
        />
      </div>
    </section>
  );
}
