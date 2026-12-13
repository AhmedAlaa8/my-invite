import { CalendarHeart, Clock, MapPin, type LucideIcon } from "lucide-react";
import Image from "next/image";
import { printedDate, printedTime } from "@/lib/event-time";
import { cn } from "@/lib/utils";
import type { Locale } from "@/types";
import { RsvpForm } from "../garden-arch/rsvp-form";
import { SOFT_ROMANTIC_ASSETS, typography, type SoftRomanticView } from "./assets";
import { IVORY_SATIN, PearlDivider, PearlSprig, PearlStrand, SATIN_BACKGROUND } from "./ornaments";

const { bouquet, sprig } = SOFT_ROMANTIC_ASSETS;

/** A section heading over a pearl divider. */
function Heading({
  id,
  locale,
  tone = "dark",
  children,
}: {
  id: string;
  locale: Locale;
  tone?: "dark" | "light";
  children: React.ReactNode;
}) {
  return (
    <div className="text-center">
      <h2
        id={id}
        className={cn(typography[locale].heading, tone === "dark" ? "text-(--sr-rosewood)" : "text-(--sr-ivory)")}
      >
        {children}
      </h2>
      <PearlDivider className="mx-auto mt-3 w-44 text-(--sr-champagne)" />
    </div>
  );
}

function DetailCard({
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
    <li
      className="relative flex items-center gap-4 rounded-[1.6rem] p-5 shadow-[0_24px_44px_-30px_rgb(90_47_59/0.55),0_0_0_1px_rgb(207_174_120/0.4)] md:flex-col md:gap-0 md:px-6 md:pt-8 md:pb-7 md:text-center"
      style={{ background: IVORY_SATIN }}
    >
      <span className="grid size-14 shrink-0 place-items-center rounded-full bg-[radial-gradient(circle_at_35%_30%,#fff,var(--sr-blush-light)_60%,var(--sr-blush))] text-(--sr-rose-text) shadow-[inset_0_0_0_1px_var(--sr-champagne),0_8px_16px_-10px_rgb(90_47_59/0.5)] md:size-16">
        <Icon className="size-6 md:size-7" strokeWidth={1.4} aria-hidden="true" />
      </span>
      <div className="min-w-0 md:mt-4">
        <p className="text-[0.85rem] font-bold text-(--sr-muted)">
          {label} {sample && <span className="font-normal text-(--sr-gold-text)">{sample}</span>}
        </p>
        <p className="mt-1 text-[1.15rem] leading-snug font-bold text-(--sr-rosewood) md:text-[1.35rem]">{value}</p>
        {sub && <p className="mt-0.5 text-[0.92rem] text-(--sr-ink)/85">{sub}</p>}
      </div>
    </li>
  );
}

/** Time, date and venue as three ivory satin cards: a row on wide screens, a stack on phones. */
export function DetailsSection({ view }: { view: SoftRomanticView }) {
  const { invitation, copy, locale, sample } = view;
  const { event, venue } = invitation;
  const labels = copy.details;
  const printed = printedDate(event.date, locale);

  return (
    <section id="details" aria-labelledby="sr-details" className="bg-(--sr-ivory) px-4 py-16 md:py-24">
      <Heading id="sr-details" locale={locale}>
        {labels.heading}
      </Heading>
      <ul className="mx-auto mt-10 grid max-w-[62rem] gap-4 md:mt-14 md:grid-cols-3 md:gap-6">
        <DetailCard
          icon={CalendarHeart}
          label={labels.date}
          sample={sample ? labels.sampleMasc : undefined}
          value={printed.weekday}
          sub={printed.date}
        />
        <DetailCard
          icon={Clock}
          label={labels.time}
          sample={sample ? labels.sampleMasc : undefined}
          value={printedTime(event.time, locale)}
        />
        <DetailCard
          icon={MapPin}
          label={labels.venue}
          sample={sample ? labels.sampleFem : undefined}
          value={venue.name[locale]}
          sub={venue.city[locale]}
        />
      </ul>
    </section>
  );
}

/**
 * The venue: an arched window beside the details — the hall's photo when the invitation has
 * one, otherwise a pearl blossom on blush satin — and the map button.
 */
export function VenueSection({ view }: { view: SoftRomanticView }) {
  const { invitation, copy, locale } = view;
  const { venue } = invitation;
  const photo = venue.photo;

  return (
    <section
      id="venue"
      aria-labelledby="sr-venue"
      className="relative px-4 py-16 md:py-24"
      style={{ background: SATIN_BACKGROUND }}
    >
      <div
        className="mx-auto grid max-w-[58rem] items-center gap-8 overflow-hidden rounded-[2.25rem] p-4 shadow-[0_40px_70px_-44px_rgb(90_47_59/0.6),0_0_0_1px_rgb(207_174_120/0.45)] md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] md:gap-12 md:p-6"
        style={{ background: IVORY_SATIN }}
      >
        <div className="relative mx-auto aspect-[4/5] w-full max-w-[19rem] overflow-hidden rounded-t-full rounded-b-[1.6rem] shadow-[inset_0_0_0_1px_var(--sr-champagne)] md:max-w-none">
          {photo ? (
            <Image
              src={photo.image.src}
              alt={photo.alt[locale]}
              fill
              sizes="(min-width: 768px) 24rem, 19rem"
              className="object-cover"
            />
          ) : (
            <div aria-hidden="true" className="absolute inset-0" style={{ background: SATIN_BACKGROUND }}>
              <Image
                src={bouquet.src}
                alt=""
                width={bouquet.width}
                height={bouquet.height}
                loading="lazy"
                sizes="(min-width: 768px) 30rem, 24rem"
                className="absolute start-0 top-0 h-auto w-[155%] max-w-none rtl:-scale-x-100"
              />
              <Image
                src={sprig.src}
                alt=""
                width={sprig.width}
                height={sprig.height}
                loading="lazy"
                sizes="12rem"
                className="absolute end-0 bottom-0 h-auto w-[62%] rtl:-scale-x-100"
              />
              <span className="absolute inset-0 grid place-items-center">
                <span className="grid size-20 place-items-center rounded-full bg-[rgb(253_248_244/0.85)] text-(--sr-rosewood) shadow-[inset_0_0_0_1px_var(--sr-champagne),0_14px_30px_-14px_rgb(90_47_59/0.7)] backdrop-blur-sm">
                  <MapPin className="size-8" strokeWidth={1.3} />
                </span>
              </span>
            </div>
          )}
          <span className="pointer-events-none absolute inset-2 rounded-t-full rounded-b-[1.2rem] border border-(--sr-ivory)/80" />
        </div>

        <div className="px-2 pb-6 text-center md:px-0 md:pb-0 md:text-start">
          <PearlStrand className="mx-auto w-28 text-(--sr-champagne) md:mx-0" count={11} />
          <h2 id="sr-venue" className={cn("mt-3 text-(--sr-rosewood)", typography[locale].heading)}>
            {copy.venueHeading}
          </h2>
          <p className="mt-4 text-[1.35rem] font-bold text-(--sr-ink)">{venue.name[locale]}</p>
          <p className="mt-1 text-[1rem] text-(--sr-muted)">{venue.city[locale]}</p>
          <a
            href={venue.mapUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-describedby={venue.mapNote ? "sr-map-note" : undefined}
            className="mt-7 inline-flex items-center justify-center gap-2 rounded-full bg-(--sr-rosewood) px-7 py-3 text-[0.92rem] font-bold text-(--sr-ivory) shadow-[0_14px_26px_-14px_rgb(90_47_59/0.95)] transition duration-300 hover:-translate-y-0.5 hover:bg-(--sr-rosewood-deep) hover:shadow-[0_0_0_2px_var(--sr-champagne)] focus-visible:shadow-[0_0_0_2px_var(--sr-champagne)]"
          >
            <MapPin className="size-4" aria-hidden="true" />
            {copy.mapButton}
          </a>
          {venue.mapNote && (
            <p id="sr-map-note" className="mt-3 text-[0.8rem] text-(--sr-muted)">
              {venue.mapNote[locale]}
            </p>
          )}
        </div>
      </div>
    </section>
  );
}

/**
 * The RSVP card: rosewood satin edged in champagne, with blossoms growing out from behind its
 * corners. The form is the shared template form (same fields, validation and demo storage),
 * dressed through the --ym-* colours it reads.
 */
export function RsvpSection({ view }: { view: SoftRomanticView }) {
  const { copy, invitation, locale } = view;
  const rsvp = copy.rsvp;

  return (
    <section
      id="rsvp"
      aria-labelledby="sr-rsvp"
      className="relative isolate overflow-hidden bg-(--sr-ivory) px-4 py-16 md:py-24"
    >
      {/* Blossoms grow in from the section's own corners, behind the card. */}
      <Image
        src={bouquet.src}
        alt=""
        width={bouquet.width}
        height={bouquet.height}
        loading="lazy"
        sizes="(min-width: 768px) 26rem, 70vw"
        className="pointer-events-none absolute end-0 top-0 -z-10 h-auto w-[70vw] max-w-[26rem] ltr:-scale-x-100"
      />
      <Image
        src={sprig.src}
        alt=""
        width={sprig.width}
        height={sprig.height}
        loading="lazy"
        sizes="14rem"
        className="pointer-events-none absolute start-0 bottom-0 -z-10 h-auto w-[42vw] max-w-[14rem] -scale-x-100 rtl:scale-x-100"
      />
      <div className="relative mx-auto max-w-[52rem]">
        <div
          className="relative overflow-hidden rounded-[2.25rem] bg-[radial-gradient(120%_90%_at_50%_0%,#7b4352_0%,var(--sr-rosewood)_48%,var(--sr-rosewood-deep)_100%)] px-5 pt-10 pb-10 shadow-[0_44px_80px_-40px_rgb(74_37_48/0.85),0_0_0_1px_rgb(207_174_120/0.5)] md:px-14 md:pt-12"
          style={
            {
              "--ym-ivory": "#fbf6f0",
              "--ym-beige": "#f6e3e0",
              "--ym-gold": "#d9b77f",
              "--ym-green": "#6e3a47",
              "--ym-forest": "#4a2530",
              "--ym-ink": "#46282f",
            } as React.CSSProperties
          }
        >
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-2.5 rounded-[1.8rem] border border-(--sr-champagne)/35"
          />
          <PearlSprig className="absolute start-5 top-5 w-9 text-(--sr-champagne) rtl:-scale-x-100" />
          <PearlSprig className="absolute end-5 top-5 w-9 -scale-x-100 text-(--sr-champagne) rtl:scale-x-100" />
          <div className="relative">
            <Heading id="sr-rsvp" locale={locale} tone="light">
              {rsvp.heading}
            </Heading>
            <p className="mx-auto mt-4 max-w-[26rem] text-center text-[0.95rem] leading-relaxed text-(--sr-ivory)/90">
              {rsvp.intro}
            </p>
            <RsvpForm slug={invitation.slug} copy={rsvp} locale={locale} />
          </div>
        </div>
      </div>
    </section>
  );
}

/** Blush footer: a strand of pearls, the couple's names and their thanks, between sprigs. */
export function SoftRomanticFooter({ view }: { view: SoftRomanticView }) {
  const { names, copy, locale } = view;
  return (
    <footer className="relative overflow-hidden px-4 pt-14 pb-12 text-center" style={{ background: SATIN_BACKGROUND }}>
      <Image
        src={sprig.src}
        alt=""
        width={sprig.width}
        height={sprig.height}
        loading="lazy"
        sizes="11rem"
        className="pointer-events-none absolute end-0 bottom-0 h-auto w-[34vw] max-w-[11rem] rtl:-scale-x-100"
      />
      <Image
        src={sprig.src}
        alt=""
        width={sprig.width}
        height={sprig.height}
        loading="lazy"
        sizes="11rem"
        className="pointer-events-none absolute start-0 bottom-0 h-auto w-[34vw] max-w-[11rem] -scale-x-100 rtl:scale-x-100"
      />
      <div className="relative">
        <PearlStrand className="mx-auto w-44 text-(--sr-champagne)" />
        <p className={cn("mt-3 text-(--sr-rosewood)", typography[locale].footerNames)}>
          {names.first} <span className="font-sans text-[0.7em] text-(--sr-gold-text)">&amp;</span> {names.second}
        </p>
        <PearlDivider className="mx-auto mt-2 w-40 text-(--sr-champagne)" />
        <p className="mt-4 text-[0.98rem] text-(--sr-ink)">{copy.footerThanks}</p>
      </div>
    </footer>
  );
}
