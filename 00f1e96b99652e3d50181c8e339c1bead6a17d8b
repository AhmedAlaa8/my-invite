import Image from "next/image";
import { GARDEN_ARCH_ASSETS } from "./assets";
import { RsvpForm } from "./rsvp-form";
import type { GardenArchView } from "./view";
import { OrnateHeading } from "./wedding-details";

/** The deep green RSVP panel with gold florals in opposite corners. */
export function RsvpSection({ view }: { view: GardenArchView }) {
  const { copy, invitation, locale } = view;
  const rsvp = copy.rsvp;

  return (
    <section id="rsvp" aria-labelledby="ym-rsvp" className="px-3 pb-8 md:px-6 md:pb-10">
      <div className="relative mx-auto max-w-[55.8rem] overflow-hidden rounded-[1.4rem] bg-[radial-gradient(120%_90%_at_50%_0%,#1f4429_0%,var(--ym-green)_45%,var(--ym-forest)_100%)] px-5 pt-7 pb-14 shadow-[0_22px_40px_-22px_rgb(16_43_24/0.85)] sm:pb-10 md:px-12 md:pt-8 md:pb-9">
        <Image
          src={GARDEN_ARCH_ASSETS.floralRsvpStart}
          alt=""
          width={100}
          height={90}
          loading="lazy"
          className="pointer-events-none absolute top-0 left-0 w-[4rem] [mask-image:radial-gradient(130%_130%_at_0%_0%,#000_60%,transparent_85%)] md:w-[6.5rem]"
        />
        <Image
          src={GARDEN_ARCH_ASSETS.floralRsvpEnd}
          alt=""
          width={109}
          height={97}
          loading="lazy"
          className="pointer-events-none absolute right-0 bottom-0 w-[4.25rem] [mask-image:radial-gradient(130%_130%_at_100%_100%,#000_60%,transparent_85%)] md:w-[7.5rem]"
        />
        <div className="relative">
          <OrnateHeading id="ym-rsvp" tone="light" locale={locale}>
            {rsvp.heading}
          </OrnateHeading>
          <p className="mx-auto mt-2 max-w-[18rem] text-center text-[0.88rem] leading-relaxed text-(--ym-ivory)/90 sm:max-w-none">
            {rsvp.intro}
          </p>
          <RsvpForm slug={invitation.slug} copy={rsvp} locale={locale} />
        </div>
      </div>
    </section>
  );
}
