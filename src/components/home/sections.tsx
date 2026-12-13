import Image from "next/image";
import Link from "next/link";
import { ButtonLink } from "@/components/ui/button";
import { ForwardArrow } from "@/components/ui/icons";
import type { Dictionary } from "@/i18n/get-dictionary";
import { publishedUrlOf } from "@/data/published-invitations";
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

/**
 * Every design in the collection, drifting past in an endless strip. Pauses on hover, stays
 * still for reduced motion; each card opens its design page (a real invitation opens its own
 * website in a new tab). The list is duplicated for a
 * seamless loop, and the copy is hidden from assistive tech and the tab order.
 */
export function CollectionStrip({ locale, dict, designs }: { locale: Locale; dict: Dictionary; designs: Design[] }) {
  const loop = [...designs, ...designs];
  return (
    <section className="py-14 sm:py-16" aria-labelledby="collection-title">
      <div className="container-page">
        <Flourished id="collection-title">{dict.home.collectionTitle}</Flourished>
      </div>
      <div className="marquee mt-10 overflow-hidden">
        <ul className="marquee-track gap-6 px-3 py-4">
          {loop.map((d, i) => {
            const copy = i >= designs.length;
            const thumb = d.images.thumbnail;
            const published = publishedUrlOf(d.slug);
            return (
              <li key={`${d.slug}-${i}`} aria-hidden={copy || undefined} className="shrink-0">
                <Link
                  href={published ?? routes.design(locale, d.slug)}
                  {...(published && { target: "_blank", rel: "noopener noreferrer" })}
                  tabIndex={copy ? -1 : undefined}
                  className="group block rounded-xl text-center"
                >
                  <Image
                    src={thumb.src}
                    alt=""
                    width={thumb.width}
                    height={thumb.height}
                    sizes="220px"
                    quality={70}
                    className="h-72 w-auto rounded-xl shadow-lift ring-1 ring-line transition duration-500 group-hover:-translate-y-1.5 group-hover:ring-gold/60"
                  />
                  <span className="mt-3 block text-sm font-medium text-muted transition group-hover:text-gold">
                    {d.title[locale]}
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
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
