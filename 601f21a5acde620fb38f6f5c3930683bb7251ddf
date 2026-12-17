import Image from "next/image";
import { printedDate, printedTime, zonedInstant } from "@/lib/event-time";
import { cn } from "@/lib/utils";
import { SOFT_ROMANTIC_ASSETS, typography, type SoftRomanticView } from "./assets";
import { PearlCountdown } from "./countdown";
import { IVORY_SATIN, PearlDivider, PearlSprig, PearlStrand, SATIN_BACKGROUND } from "./ornaments";

const { bouquet, sprig } = SOFT_ROMANTIC_ASSETS;

/**
 * Blush satin with pearl blossoms growing in from the corners: the bouquet from the top
 * corners (mirrored on the far side on wide screens) and sprigs from the bottom corners.
 * The pieces are drawn from their own corner, so in Arabic the start corner is the right.
 */
function Florals() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0">
      <Image
        src={bouquet.src}
        alt=""
        width={bouquet.width}
        height={bouquet.height}
        preload
        fetchPriority="high"
        sizes="(min-width: 1024px) 34rem, (min-width: 768px) 46vw, 86vw"
        className="absolute start-0 top-0 h-auto w-[86vw] max-w-[34rem] md:w-[46vw] rtl:-scale-x-100"
      />
      <Image
        src={bouquet.src}
        alt=""
        width={bouquet.width}
        height={bouquet.height}
        sizes="34rem"
        className="absolute end-0 top-0 hidden h-auto w-[30vw] max-w-[30rem] opacity-90 lg:block ltr:-scale-x-100"
      />
      <Image
        src={sprig.src}
        alt=""
        width={sprig.width}
        height={sprig.height}
        sizes="(min-width: 768px) 16rem, 40vw"
        className="absolute end-0 bottom-0 h-auto w-[40vw] max-w-[16rem] rtl:-scale-x-100"
      />
      <Image
        src={sprig.src}
        alt=""
        width={sprig.width}
        height={sprig.height}
        sizes="14rem"
        className="absolute start-0 bottom-0 hidden h-auto w-[14rem] -scale-x-100 md:block rtl:scale-x-100"
      />
      {/* Soft window light falling on the card. */}
      <div className="absolute inset-x-0 top-1/4 mx-auto h-[28rem] max-w-[40rem] rounded-full bg-[radial-gradient(closest-side,rgb(255_255_255/0.75),transparent)]" />
    </div>
  );
}

/**
 * The invitation card: warm ivory satin in a double champagne frame, a strand of pearls over
 * the names, and the date beneath. The countdown tiles rest on its lower edge.
 */
export function HeroSection({ view }: { view: SoftRomanticView }) {
  const { invitation, copy, names, locale } = view;
  const { event, countdown } = invitation;
  const type = typography[locale];
  const printed = printedDate(event.date, locale);

  return (
    <section
      id="home"
      aria-labelledby="sr-names"
      className="relative isolate overflow-hidden px-4 pt-[30vw] pb-16 sm:pt-40 md:pt-28 md:pb-24"
      style={{ background: SATIN_BACKGROUND }}
    >
      <Florals />

      <div className="relative mx-auto max-w-[37rem] motion-safe:animate-settle">
        <div
          className="relative rounded-[2.25rem] px-6 pt-9 pb-10 text-center shadow-[0_40px_80px_-40px_rgb(90_47_59/0.55),0_0_0_1px_rgb(207_174_120/0.55)] sm:px-12 md:pt-11 md:pb-12"
          style={{ background: IVORY_SATIN }}
        >
          {/* Inner hairline frame. */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-2.5 rounded-[1.8rem] border border-(--sr-champagne)/50"
          />
          <PearlSprig className="absolute start-4 top-4 w-8 text-(--sr-champagne) rtl:-scale-x-100" />
          <PearlSprig className="absolute end-4 top-4 w-8 -scale-x-100 text-(--sr-champagne) rtl:scale-x-100" />

          <PearlStrand className="mx-auto w-40 text-(--sr-champagne) md:w-48" />
          <p className={cn("mt-3 text-(--sr-rose-text)", type.eyebrow)}>{copy.eyebrow}</p>
          <h1 id="sr-names" className={cn("mt-2 text-(--sr-rosewood)", type.names)}>
            {names.first} <span className="mx-1 text-[0.7em] text-(--sr-gold-text)">{copy.joiner}</span> {names.second}
          </h1>
          <p className="mt-2 text-[1.05rem] leading-[1.95] text-balance text-(--sr-ink) md:text-[1.2rem]">
            {copy.message[0]}
            <br />
            {copy.message[1]}
          </p>
          <PearlDivider className="mx-auto mt-6 w-48 text-(--sr-champagne)" />
          <p className="mt-4 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-[0.98rem] font-bold text-(--sr-ink) md:text-[1.08rem]">
            <span>{printed.weekday}</span>
            <span aria-hidden="true" className="size-1.5 rounded-full bg-(--sr-champagne)" />
            <span>{printed.date}</span>
            <span aria-hidden="true" className="size-1.5 rounded-full bg-(--sr-champagne)" />
            <span>{printedTime(event.time, locale)}</span>
          </p>
          <p className="mt-1 text-[0.92rem] text-(--sr-muted)">
            {invitation.venue.name[locale]} · {invitation.venue.city[locale]}
          </p>
        </div>

        {countdown.enabled && (
          <div className="relative mx-auto -mt-6 w-[calc(100%-0.5rem)] sm:w-[calc(100%-3rem)]">
            <p className="mx-auto mb-3 w-fit rounded-full bg-(--sr-rosewood) px-4 py-1 text-[0.78rem] font-bold text-(--sr-ivory) shadow-[0_6px_14px_-8px_rgb(90_47_59/0.9)] md:text-[0.82rem]">
              {copy.countdownLabel[invitation.status]}
            </p>
            <PearlCountdown
              target={zonedInstant(event.date, event.time, event.timeZone)}
              labels={copy.countdown}
              passed={copy.countdownPassed[invitation.status]}
            />
          </div>
        )}
      </div>
    </section>
  );
}
