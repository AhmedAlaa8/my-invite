import Image from "next/image";
import { ButtonLink } from "@/components/ui/button";
import { ForwardArrow } from "@/components/ui/icons";
import type { Dictionary } from "@/i18n/get-dictionary";
import { routes } from "@/lib/routes";
import type { Design, Locale } from "@/types";

/** Section title with gold flourishes either side. */
function Flourished({ id, children }: { id: string; children: string }) {
  return (
    <div className="flex items-center justify-center gap-4">
      <span aria-hidden className="ornament w-12 sm:w-24" />
      <h2 id={id} className="text-center font-display text-display-sm font-bold text-ink">
        {children}
      </h2>
      <span aria-hidden className="ornament w-12 sm:w-24" />
    </div>
  );
}

/** A product card: its artwork presented on a soft, blurred field of its own colours. */
function ProductCard({
  title,
  body,
  cta,
  href,
  design,
  tilt,
}: {
  title: string;
  body: string;
  cta: string;
  href: string;
  design: Design;
  tilt: string;
}) {
  const thumb = design.images.thumbnail;
  return (
    <article className="group overflow-hidden rounded-[1.5rem] bg-surface shadow-lift ring-1 ring-line">
      <div className="relative flex h-64 items-center justify-center overflow-hidden sm:h-72">
        <div
          aria-hidden
          className="absolute inset-0 scale-125 bg-cover bg-center blur-2xl"
          style={{ backgroundImage: thumb.blurDataURL ? `url(${thumb.blurDataURL})` : undefined }}
        />
        <div
          aria-hidden
          className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_40%,rgb(5_7_13/0.45))]"
        />
        <Image
          src={thumb.src}
          alt=""
          width={thumb.width}
          height={thumb.height}
          sizes="12rem"
          quality={70}
          className={`relative h-[82%] w-auto rounded-md shadow-[0_24px_40px_-16px_rgb(0_0_0/0.6)] transition-transform duration-500 ease-out-soft group-hover:scale-[1.04] ${tilt}`}
        />
      </div>
      <div className="p-6 text-center">
        <h3 className="font-display text-2xl font-bold text-ink">{title}</h3>
        <p className="mt-2 text-sm text-muted">{body}</p>
        <ButtonLink href={href} variant="outline" size="sm" className="mt-5">
          {cta}
          <ForwardArrow />
        </ButtonLink>
      </div>
    </article>
  );
}

export function AvailableDesigns({
  locale,
  dict,
  invitation,
  pass,
}: {
  locale: Locale;
  dict: Dictionary;
  invitation: Design;
  pass: Design;
}) {
  return (
    <section className="container-page py-16 sm:py-20" aria-labelledby="available-title">
      <Flourished id="available-title">{dict.home.availableTitle}</Flourished>
      <div className="mx-auto mt-10 grid max-w-4xl grid-cols-1 gap-6 sm:grid-cols-2">
        <ProductCard
          title={dict.home.invitationsTitle}
          body={dict.home.invitationsBody}
          cta={dict.home.viewDesigns}
          href={`${routes.designs(locale)}?filter=wedding-invitation`}
          design={invitation}
          tilt="-rotate-2"
        />
        <ProductCard
          title={dict.home.passesTitle}
          body={dict.home.passesBody}
          cta={dict.home.viewDesigns}
          href={routes.passes(locale)}
          design={pass}
          tilt="rotate-2"
        />
      </div>
    </section>
  );
}
