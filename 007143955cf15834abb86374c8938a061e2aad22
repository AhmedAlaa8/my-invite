import { CalendarDays, Clock, Info, MapPin } from "lucide-react";
import type { Dictionary } from "@/i18n/get-dictionary";
import type { EventDetails } from "@/types";
import { ArchScene, SectionTitle, Sprig } from "./ornament";

/**
 * Event sections shared by invitation and pass microsites. Sample values carry a small
 * "(sample)" tag next to their label; confirmed events show none. All copy is in the
 * design's language.
 */

type T = Dictionary["microsite"];

function Label({ children, sample, tag }: { children: React.ReactNode; sample: boolean; tag: string }) {
  return (
    <h3 className="mt-2 text-sm text-(--inv-muted)">
      {children}
      {sample && <span className="ms-1 text-xs">({tag})</span>}
    </h3>
  );
}

function DetailColumn({
  icon: Icon,
  label,
  sample,
  tag,
  children,
}: {
  icon: typeof Clock;
  label: string;
  sample: boolean;
  tag: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col items-center px-2 text-center sm:px-6">
      <Icon aria-hidden strokeWidth={1.5} className="size-7 text-(--inv-accent)" />
      <Label sample={sample} tag={tag}>
        {label}
      </Label>
      <div className="mt-1 leading-snug font-bold text-(--inv-deep) sm:text-lg">{children}</div>
    </div>
  );
}

/** Time · date · venue in three columns with hairline dividers, as on the reference design. */
export function DetailsSection({
  t,
  event,
  title,
  dateNoteLanguage,
}: {
  t: T;
  event: EventDetails;
  title: string;
  dateNoteLanguage: "ar" | "en";
}) {
  const { datePrinted, weekdayPrinted, times, venue } = event;
  if (!datePrinted && !times?.length && !venue) return null;
  const sample = event.status === "sample";
  return (
    <section id="details" aria-labelledby="details-title" className="reveal scroll-mt-16 px-4 pt-14 pb-10">
      <SectionTitle id="details-title">{title}</SectionTitle>
      <div className="mx-auto mt-8 grid max-w-3xl auto-cols-fr grid-flow-col divide-x divide-(--inv-accent)/35">
        <DetailColumn icon={Clock} label={t.time} sample={sample} tag={t.sampleTag}>
          {times?.length ? (
            <ul className="space-y-0.5">
              {times.map((time) => (
                <li key={time.label}>
                  {times.length > 1 && (
                    <span className="block text-xs font-normal text-(--inv-muted)">{time.label}</span>
                  )}
                  <bdi>{time.display}</bdi>
                </li>
              ))}
            </ul>
          ) : (
            <span className="text-sm font-normal text-(--inv-muted)">{t.timeTbc}</span>
          )}
        </DetailColumn>
        {datePrinted && (
          <DetailColumn icon={CalendarDays} label={t.date} sample={sample} tag={t.sampleTag}>
            {weekdayPrinted && <span className="block">{weekdayPrinted}</span>}
            <bdi className="text-[0.95em]">{datePrinted}</bdi>
          </DetailColumn>
        )}
        {venue && (
          <DetailColumn icon={MapPin} label={t.venue} sample={sample} tag={t.sampleTag}>
            <bdi>{venue.name}</bdi>
            {(venue.city || venue.country) && (
              <span className="block text-xs font-normal text-(--inv-muted)">
                {[venue.city, venue.country].filter(Boolean).join("، ")}
              </span>
            )}
          </DetailColumn>
        )}
      </div>
      {sample && event.dateNote && (
        <p className="mx-auto mt-6 flex max-w-xl items-start justify-center gap-2 text-center text-xs text-(--inv-muted)">
          <Info aria-hidden className="mt-0.5 size-3.5 shrink-0" />
          {event.dateNote[dateNoteLanguage]}
        </p>
      )}
    </section>
  );
}

/**
 * The venue card: details and directions beside a line drawing of an arched hall. A drawing,
 * not a photo — a stock photo would wrongly suggest it shows the actual venue.
 */
export function VenueSection({ t, event }: { t: T; event: EventDetails }) {
  const venue = event.venue;
  if (!venue) return null;
  const sample = event.status === "sample";
  return (
    <section id="venue" aria-labelledby="venue-title" className="reveal scroll-mt-16 px-4 pb-12">
      <div className="mx-auto grid max-w-3xl overflow-hidden rounded-2xl bg-(--inv-surface) shadow-[0_24px_50px_-30px_rgb(0_0_0/0.45)] ring-1 ring-(--inv-line) sm:grid-cols-[1fr_1.15fr]">
        <div className="relative flex flex-col items-center justify-center px-6 py-8 text-center">
          <Sprig className="absolute end-3 top-3 rotate-[-25deg] opacity-70" />
          <h2 id="venue-title" className="font-display text-2xl font-bold text-(--inv-deep)">
            {t.venueCardTitle}
          </h2>
          <p className="mt-3 text-lg font-bold text-(--inv-ink)">
            <bdi>{venue.name}</bdi>
            {sample && <span className="ms-1 text-xs font-normal text-(--inv-muted)">({t.sampleTag})</span>}
          </p>
          {(venue.city || venue.country) && (
            <p className="text-sm text-(--inv-muted)">{[venue.city, venue.country].filter(Boolean).join("، ")}</p>
          )}
          {venue.address && <p className="text-sm text-(--inv-muted)">{venue.address}</p>}
          {venue.mapsUrl ? (
            <a
              href={venue.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex h-10 items-center gap-2 rounded-full bg-(--inv-deep) px-5 text-sm font-medium text-(--inv-on-deep) transition hover:brightness-125"
            >
              <MapPin aria-hidden className="size-4" />
              {t.showOnMap}
            </a>
          ) : (
            <p className="mt-4 max-w-56 text-xs text-(--inv-muted)">{t.mapUnavailable}</p>
          )}
        </div>
        <div className="relative min-h-44 sm:min-h-full">
          <ArchScene className="absolute inset-0" />
        </div>
      </div>
    </section>
  );
}
