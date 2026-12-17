import { BadgeCheck, CirclePlay, ExternalLink, LayoutGrid, ShieldCheck, Sparkles } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { ButtonLink } from "@/components/ui/button";
import { ForwardArrow } from "@/components/ui/icons";
import { format } from "@/i18n/config";
import type { Dictionary } from "@/i18n/get-dictionary";
import { withBasePath } from "@/lib/base-path";
import { cn } from "@/lib/utils";
import type { ImageAsset } from "@/types";

/** Eyebrow, title and intro of a homepage section, in the hero's ivory-and-gold voice. */
function SectionIntro({ id, eyebrow, title, body }: { id: string; eyebrow: string; title: string; body: string }) {
  return (
    <div className="mx-auto max-w-2xl text-center">
      <p className="eyebrow flex items-center justify-center gap-3">
        <span aria-hidden className="h-px w-8 bg-gold/60" />
        {eyebrow}
        <span aria-hidden className="h-px w-8 bg-gold/60" />
      </p>
      <h2
        id={id}
        className="mt-4 font-display text-display-sm font-bold text-balance text-[#f3ead8] [&:lang(ar)]:font-sans [&:lang(ar)]:leading-[1.35]"
      >
        {title}
      </h2>
      <p className="mt-3 text-pretty text-ivory/75 [&:lang(ar)]:leading-loose">{body}</p>
    </div>
  );
}

/** A real project, as shown on the homepage. Built from the catalog; nothing here is invented. */
export interface RealWorkItem {
  slug: string;
  name: string;
  /** `published`: a real couple's live invitation (opens their own website in a new tab). */
  status: "published" | "approved";
  note: string;
  href: string;
  image: ImageAsset;
  alt: string;
}

const REAL_WORK_MAT: Record<RealWorkItem["status"], string> = {
  // Ivory and gold, from the couple's own artwork.
  published: "radial-gradient(75% 65% at 50% 40%, rgb(214 179 115 / 0.3), rgb(10 20 17) 78%)",
  // The approved design's forest green.
  approved: "radial-gradient(75% 65% at 50% 40%, rgb(35 76 49 / 0.85), rgb(8 18 12) 80%)",
};

function RealWorkCard({ item, dict }: { item: RealWorkItem; dict: Dictionary }) {
  const t = dict.home;
  const published = item.status === "published";
  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-[1.75rem] border border-gold/20 bg-[#0a1411] shadow-[0_40px_70px_-44px_rgb(0_0_0/0.95)] transition duration-500 ease-out-soft hover:-translate-y-1 hover:border-gold/50">
      <div className="relative aspect-[4/3.6] overflow-hidden" style={{ background: REAL_WORK_MAT[item.status] }}>
        <Image
          src={item.image.src}
          alt={item.alt}
          fill
          sizes="(min-width: 1024px) 30rem, (min-width: 768px) 46vw, 92vw"
          quality={78}
          placeholder={item.image.blurDataURL ? "blur" : "empty"}
          blurDataURL={item.image.blurDataURL}
          className="object-contain px-6 pt-8 pb-4 drop-shadow-[0_26px_34px_rgb(0_0_0/0.65)] transition duration-700 ease-out-soft group-hover:scale-[1.03]"
        />
        <p
          className={cn(
            "absolute start-4 top-4 inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold shadow-[0_6px_14px_-6px_rgb(0_0_0/0.8)]",
            published ? "bg-[#e2c27e] text-[#14100a]" : "border border-gold/50 bg-[#0c2015]/90 text-[#f3ead8]",
          )}
        >
          {published ? (
            <BadgeCheck aria-hidden className="size-3.5" />
          ) : (
            <ShieldCheck aria-hidden className="size-3.5" />
          )}
          {published ? t.realBadge : t.approvedBadge}
        </p>
      </div>
      <div className="flex flex-1 flex-col items-start border-t border-gold/15 px-6 pt-5 pb-6 sm:px-8">
        <h3 className="font-display text-[1.9rem] leading-tight font-bold text-[#f3ead8] [&:lang(ar)]:font-sans [&:lang(ar)]:text-[1.6rem]">
          {item.name}
        </h3>
        <p className="mt-1.5 text-sm text-ivory/70">{item.note}</p>
        <a
          href={withBasePath(item.href)}
          {...(published && { target: "_blank", rel: "noopener noreferrer" })}
          className="mt-5 inline-flex items-center gap-2 rounded-full border border-gold/45 px-5 py-2.5 text-sm font-semibold text-[#e2c27e] transition duration-300 group-hover:border-gold group-hover:bg-gold/10 after:absolute after:inset-0 after:rounded-[1.75rem] focus-visible:outline-none focus-visible:after:outline-2 focus-visible:after:outline-offset-4 focus-visible:after:outline-gold"
        >
          {published ? t.realOpen : t.approvedOpen}
          {published ? (
            <>
              <ExternalLink aria-hidden className="size-4" />
              <span className="sr-only"> {dict.labels.newTab}</span>
            </>
          ) : (
            <ForwardArrow />
          )}
        </a>
      </div>
    </article>
  );
}

/**
 * Real work, right after the hero: the published invitation of a real couple and the approved
 * Yousef & Maryam design, each exactly once, side by side on wide screens. Demo templates are
 * kept to their own section.
 */
export function RealWork({ dict, items }: { dict: Dictionary; items: RealWorkItem[] }) {
  const t = dict.home;
  return (
    <section className="container-page py-16 sm:py-20" aria-labelledby="real-work-title">
      <SectionIntro id="real-work-title" eyebrow={t.realWorkEyebrow} title={t.realWorkTitle} body={t.realWorkBody} />
      <ul className="mx-auto mt-10 grid max-w-5xl gap-6 md:grid-cols-2 lg:gap-8">
        {items.map((item) => (
          <li key={item.slug}>
            <RealWorkCard item={item} dict={dict} />
          </li>
        ))}
      </ul>
    </section>
  );
}

/** A template in the demo gallery, previewed through one of its sample invitations. */
export interface DemoTemplateItem {
  id: string;
  title: string;
  description: string;
  href: string;
  image: ImageAsset;
  isDefault: boolean;
}

function DemoBadges({ item, dict }: { item: DemoTemplateItem; dict: Dictionary }) {
  return (
    <div className="flex flex-wrap gap-1.5">
      {item.isDefault && (
        <span className="inline-flex items-center gap-1 rounded-full bg-[#e2c27e] px-2.5 py-0.5 text-[0.72rem] font-bold text-[#14100a]">
          <Sparkles aria-hidden className="size-3" />
          {dict.labels.defaultDesign}
        </span>
      )}
      <span className="inline-flex items-center gap-1 rounded-full border border-ivory/25 px-2.5 py-0.5 text-[0.72rem] font-semibold text-ivory/85">
        <CirclePlay aria-hidden className="size-3" />
        {dict.home.demoBadge}
      </span>
    </div>
  );
}

/** Link that turns the whole card into one target, labelled by the template's name. */
function PreviewLink({ item, dict }: { item: DemoTemplateItem; dict: Dictionary }) {
  return (
    <Link
      href={item.href}
      className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-[#e2c27e] underline-offset-4 group-hover:underline after:absolute after:inset-0 after:rounded-[inherit] focus-visible:outline-none focus-visible:after:outline-2 focus-visible:after:outline-offset-4 focus-visible:after:outline-gold"
    >
      {dict.home.demoPreview}
      <span className="sr-only">: {item.title}</span>
      <ForwardArrow className="transition-transform group-hover:translate-x-1 rtl:group-hover:-translate-x-1" />
    </Link>
  );
}

/** The default template: a large card with its preview standing tall on a blush mat. */
function FeatureTemplateCard({ item, dict }: { item: DemoTemplateItem; dict: Dictionary }) {
  return (
    <article className="group relative grid h-full overflow-hidden rounded-[1.75rem] border border-gold/25 bg-[#0d0a0b] shadow-[0_40px_70px_-44px_rgb(0_0_0/0.95)] transition duration-500 ease-out-soft hover:border-gold/55 sm:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
      <div className="relative aspect-[4/4.2] bg-[radial-gradient(80%_70%_at_50%_35%,#f3dad6,#c99a9f_60%,#3a2026)] sm:aspect-auto sm:min-h-[26rem]">
        <Image
          src={item.image.src}
          alt={format(dict.home.demoAlt, { title: item.title })}
          fill
          sizes="(min-width: 1024px) 20rem, (min-width: 640px) 45vw, 92vw"
          quality={78}
          placeholder={item.image.blurDataURL ? "blur" : "empty"}
          blurDataURL={item.image.blurDataURL}
          className="object-contain px-6 pt-6 pb-4 drop-shadow-[0_24px_30px_rgb(58_32_38/0.6)] transition duration-700 ease-out-soft group-hover:-translate-y-1.5"
        />
      </div>
      <div className="flex flex-col justify-center px-6 py-7 sm:px-8">
        <DemoBadges item={item} dict={dict} />
        <h3 className="mt-4 font-display text-[2.1rem] leading-tight font-bold text-[#f3ead8] [&:lang(ar)]:font-sans [&:lang(ar)]:text-[1.75rem]">
          {item.title}
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-ivory/75">{item.description}</p>
        <PreviewLink item={item} dict={dict} />
      </div>
    </article>
  );
}

/** Other templates: a compact card with the preview beside the text. */
function TemplateCard({ item, dict }: { item: DemoTemplateItem; dict: Dictionary }) {
  return (
    <article className="group relative flex h-full gap-5 overflow-hidden rounded-[1.5rem] border border-gold/15 bg-[#0a1411] p-4 transition duration-500 ease-out-soft hover:-translate-y-0.5 hover:border-gold/45">
      <div className="relative w-28 shrink-0 overflow-hidden rounded-[1rem] bg-[radial-gradient(90%_70%_at_50%_30%,rgb(23_63_53/0.55),#07100d_85%)] sm:w-32">
        <Image
          src={item.image.src}
          alt={format(dict.home.demoAlt, { title: item.title })}
          fill
          sizes="8rem"
          quality={72}
          className="object-contain p-2 transition duration-700 ease-out-soft group-hover:scale-[1.04]"
        />
      </div>
      <div className="flex min-w-0 flex-col justify-center py-1">
        <DemoBadges item={item} dict={dict} />
        <h3 className="mt-3 text-lg font-bold text-[#f3ead8]">{item.title}</h3>
        <p className="mt-1 line-clamp-3 text-sm text-ivory/70">{item.description}</p>
        <PreviewLink item={item} dict={dict} />
      </div>
    </article>
  );
}

/**
 * The demo gallery: the template registry, the default template (Soft Romantic) first and
 * largest. Every preview opens a sample invitation — never a real couple's invitation.
 */
export function DemoTemplates({
  dict,
  items,
  allDesignsHref,
}: {
  dict: Dictionary;
  items: DemoTemplateItem[];
  allDesignsHref: string;
}) {
  const t = dict.home;
  const [feature, ...rest] = items;
  return (
    <section className="container-page py-16 sm:py-20" aria-labelledby="demo-templates-title">
      <SectionIntro id="demo-templates-title" eyebrow={t.demosEyebrow} title={t.demosTitle} body={t.demosBody} />
      <ul className="mx-auto mt-10 grid max-w-6xl gap-5 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)] lg:gap-6">
        <li className="lg:row-span-2">
          <FeatureTemplateCard item={feature} dict={dict} />
        </li>
        {rest.map((item) => (
          <li key={item.id}>
            <TemplateCard item={item} dict={dict} />
          </li>
        ))}
      </ul>
      <div className="mt-10 flex justify-center">
        <ButtonLink href={allDesignsHref} variant="outline" size="lg" className="bg-bg/40 hover:-translate-y-0.5">
          <LayoutGrid aria-hidden className="size-[1.05rem] shrink-0 text-gold" strokeWidth={1.8} />
          {t.allDesigns}
        </ButtonLink>
      </div>
    </section>
  );
}
