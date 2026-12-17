import { BadgeCheck, ExternalLink, CirclePlay } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { ForwardArrow } from "@/components/ui/icons";
import { Badge, Swatches } from "@/components/ui/primitives";
import { cn } from "@/lib/utils";
import type { GalleryItem } from "@/lib/gallery";
import { imageSizes } from "@/lib/images";

export interface CardLabels {
  category: string;
  language: string;
  preview: string;
  featured?: string;
  defaultDesign?: string;
  realAvailable: string;
  liveDemo: string;
  openOriginal: string;
  previewDemo: string;
  newTab: string;
}

const ctaClass =
  "relative z-10 mt-3 inline-flex items-center gap-1.5 rounded-sm text-sm font-medium text-gold underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold";

/**
 * A portfolio card: the artwork at its natural proportions (never cropped or stretched),
 * framed on a dark mat tinted with the design's own palette. A real invitation's card opens the
 * couple's own website in a new tab (with a link to its design page); any other card opens its
 * design page, and its CTA opens the local demo.
 */
export function DesignCard({
  item,
  labels,
  eager = false,
  headingLevel: Heading = "h3",
}: {
  item: GalleryItem;
  labels: CardLabels;
  eager?: boolean;
  headingLevel?: "h2" | "h3";
}) {
  const tint = item.swatches[0]?.hex ?? "#E9DFD1";
  const { thumbnail } = item;
  const published = item.status === "published";

  return (
    <article className="group relative rounded-[1.4rem] bg-surface p-3 ring-1 ring-line transition duration-300 hover:-translate-y-1 hover:shadow-glow hover:ring-gold/40">
      <div
        className="relative overflow-hidden rounded-[1rem] p-5 sm:p-6"
        style={{
          background: `radial-gradient(100% 80% at 50% 20%, color-mix(in oklab, ${tint} 28%, transparent), transparent 80%), #0b1122`,
        }}
      >
        <Image
          src={thumbnail.src}
          alt={item.alt}
          width={thumbnail.width}
          height={thumbnail.height}
          sizes={imageSizes.card}
          quality={70}
          placeholder={thumbnail.blurDataURL ? "blur" : "empty"}
          blurDataURL={thumbnail.blurDataURL}
          loading={eager ? "eager" : "lazy"}
          className="h-auto w-full rounded-md shadow-[0_18px_36px_-16px_rgb(42_31_23/0.55)] transition-transform duration-700 ease-out-soft group-hover:scale-[1.025]"
        />
        <div className="absolute start-3 top-3 flex flex-wrap gap-1.5">
          {item.isDefault && labels.defaultDesign ? (
            <Badge tone="gold">{labels.defaultDesign}</Badge>
          ) : (
            item.featured && labels.featured && <Badge tone="gold">{labels.featured}</Badge>
          )}
          <Badge>{labels.category}</Badge>
          {item.status === "published" && (
            <Badge tone="confirmed">
              <BadgeCheck aria-hidden className="size-3.5" />
              {labels.realAvailable}
            </Badge>
          )}
          {item.status === "demo" && (
            <Badge tone="sample">
              <CirclePlay aria-hidden className="size-3.5" />
              {labels.liveDemo}
            </Badge>
          )}
        </div>
      </div>

      <div className="px-2 pt-4 pb-2">
        <div className="flex items-center justify-between gap-3 text-xs text-muted">
          <span className="min-w-0">
            {labels.language} · {item.style}
          </span>
          <Swatches swatches={item.swatches} />
        </div>
        <Heading className="mt-2 font-display text-[1.65rem] leading-tight font-semibold text-ink">
          <Link
            href={published ? item.ctaHref : item.href}
            {...(published && { target: "_blank", rel: "noopener noreferrer" })}
            className="rounded-sm outline-none after:absolute after:inset-0 after:rounded-[1.4rem] focus-visible:after:outline-2 focus-visible:after:outline-offset-4 focus-visible:after:outline-gold"
          >
            {item.title}
            {published && <span className="sr-only"> {labels.newTab}</span>}
          </Link>
        </Heading>
        <p className="mt-1.5 line-clamp-2 text-sm text-muted">{item.description}</p>
        {published ? (
          <div className="flex flex-wrap items-center gap-x-5">
            <a href={item.ctaHref} target="_blank" rel="noopener noreferrer" className={ctaClass}>
              <ExternalLink aria-hidden className="size-4" />
              {labels.openOriginal}
              <span className="sr-only"> {labels.newTab}</span>
            </a>
            <Link href={item.href} className={cn(ctaClass, "text-muted hover:text-gold")}>
              {labels.preview}
            </Link>
          </div>
        ) : item.status === "demo" ? (
          <Link href={item.ctaHref} className={ctaClass}>
            {labels.previewDemo}
            <ForwardArrow className="transition-transform group-hover:translate-x-1 rtl:group-hover:-translate-x-1" />
          </Link>
        ) : (
          <span className="mt-3 inline-flex items-center gap-1.5 text-sm font-medium text-gold">
            {labels.preview}
            <ForwardArrow className="transition-transform group-hover:translate-x-1 rtl:group-hover:-translate-x-1" />
          </span>
        )}
      </div>
    </article>
  );
}
