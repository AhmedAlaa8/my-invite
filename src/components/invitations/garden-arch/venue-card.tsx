import { MapPin } from "lucide-react";
import Image from "next/image";
import { cn } from "@/lib/utils";
import { GARDEN_ARCH_ASSETS } from "./assets";
import type { GardenArchView } from "./view";

/** Ivory card: venue details beside (phones: under) a photo of the hall, when there is one. */
export function VenueCard({ view }: { view: GardenArchView }) {
  const { invitation, copy, locale } = view;
  const { venue } = invitation;
  const photo = venue.photo;

  return (
    <section id="venue" aria-labelledby="ym-venue" className="px-3 pb-8 md:px-6 md:pb-10">
      <div
        className={cn(
          "relative mx-auto grid items-center gap-4 rounded-[1.1rem] border border-(--ym-gold)/50 bg-[linear-gradient(135deg,#fbf7ef,var(--ym-ivory))] p-2.5 shadow-[0_16px_34px_-20px_rgb(32_37_28/0.55)] md:gap-2 md:p-2.5",
          photo ? "max-w-[51rem] md:grid-cols-[1fr_27.6rem]" : "max-w-[30rem] pt-6",
        )}
      >
        {/* The floral sits on the details' outer corner: top right in Arabic, top left in English. */}
        <Image
          src={GARDEN_ARCH_ASSETS.floralVenue}
          alt=""
          width={60}
          height={50}
          className="pointer-events-none absolute start-0 top-0 hidden w-[3.75rem] rounded-ss-[1.1rem] md:block ltr:-scale-x-100"
        />
        <div className="order-2 px-4 pb-4 text-center md:order-1 md:py-4">
          <h2 id="ym-venue" className="text-[1.4rem] font-bold text-(--ym-forest) md:text-[1.5rem]">
            {copy.venueHeading}
          </h2>
          <p className="mt-3 text-[1.1rem] font-bold text-(--ym-green)">{venue.name[locale]}</p>
          <p className="mt-0.5 text-[0.88rem] text-(--ym-gold-text)">{venue.city[locale]}</p>
          <a
            href={venue.mapUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-describedby={venue.mapNote ? "ym-map-note" : undefined}
            className="mt-5 inline-flex w-full max-w-[15rem] items-center justify-center gap-2 rounded-full bg-(--ym-green) px-5 py-2.5 text-[0.85rem] font-bold text-(--ym-ivory) shadow-[0_8px_16px_-10px_rgb(16_43_24/0.9)] transition duration-300 hover:bg-(--ym-forest) hover:shadow-[0_0_0_2px_var(--ym-gold)] focus-visible:shadow-[0_0_0_2px_var(--ym-gold)]"
          >
            <MapPin className="size-4" aria-hidden="true" />
            {copy.mapButton}
          </a>
          {venue.mapNote && (
            <p id="ym-map-note" className="mt-2 text-[0.75rem] text-(--ym-ink)/75">
              {venue.mapNote[locale]}
            </p>
          )}
        </div>
        {photo && (
          <Image
            src={photo.image.src}
            alt={photo.alt[locale]}
            width={photo.image.width}
            height={photo.image.height}
            sizes="(min-width: 768px) 442px, calc(100vw - 2.75rem)"
            className="order-1 aspect-[434/166] h-auto w-full rounded-[0.8rem] object-cover md:order-2"
          />
        )}
      </div>
    </section>
  );
}
