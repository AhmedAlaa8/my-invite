import { BadgeCheck, CirclePlay, ExternalLink, Info, Languages, Sparkles } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { DesignCard } from "@/components/gallery/design-card";
import { DevicePreview } from "@/components/gallery/device-preview";
import { FeatureList } from "@/components/gallery/feature-list";
import { ButtonLink, buttonStyles } from "@/components/ui/button";
import { ForwardArrow } from "@/components/ui/icons";
import { JsonLd } from "@/components/ui/json-ld";
import { Badge, SectionHeading, Swatches } from "@/components/ui/primitives";
import { QrCode } from "@/components/ui/qr-code";
import { categoryOf, designs, getCollectionMembers, getDesign, getRelatedDesigns } from "@/data/designs";
import { templateInvitations } from "@/data/template-invitations";
import { isLocale, localizedPath, locales } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { printedDate } from "@/lib/event-time";
import { languagesLabel } from "@/lib/gallery";
import { cardStatusLabels, toGalleryItem } from "@/lib/gallery-items";
import { imageSizes } from "@/lib/images";
import { pageMetadata, siteUrl } from "@/lib/metadata";
import { designDestination, routes } from "@/lib/routes";
import type { Design } from "@/types";

export function generateStaticParams() {
  return locales.flatMap((locale) => designs.map((d) => ({ locale, slug: d.slug })));
}

export async function generateMetadata({ params }: PageProps<"/[locale]/designs/[slug]">): Promise<Metadata> {
  const { locale, slug } = await params;
  const design = getDesign(slug);
  if (!isLocale(locale) || !design) return {};
  const category = getDictionary(locale).labels.categories[categoryOf(design)];
  // A variant's page stays reachable, but search engines are pointed at the invitation's listed page.
  const canonical = design.type === "invitation" && design.variantOf ? design.variantOf : slug;
  return pageMetadata({
    locale,
    path: `/designs/${canonical}`,
    title: `${design.title[locale]} — ${category}`,
    description: design.description[locale],
    image: design.images.og,
    imageAlt: design.alt[locale],
  });
}

function statusOf(design: Design) {
  return design.type === "collection" ? "sample" : design.event.status;
}

export default async function DesignPage({ params }: PageProps<"/[locale]/designs/[slug]">) {
  const { locale, slug } = await params;
  const design = getDesign(slug);
  if (!isLocale(locale) || !design) notFound();

  const dict = getDictionary(locale);
  const category = categoryOf(design);
  const destination = designDestination(locale, design);
  const demo = destination?.kind === "demo" ? destination.href : undefined;
  /** A real invitation's own website: every CTA and the QR lead here, never to a local demo. */
  const published = destination?.kind === "published" ? destination.href : undefined;
  const status = statusOf(design);
  const original = design.images.original;
  const related = getRelatedDesigns(design).map((d) => toGalleryItem(d, locale));
  const members = design.type === "collection" ? getCollectionMembers(design) : [];
  const pageUrl = new URL(routes.design(locale, slug), siteUrl).toString();
  const languages = languagesLabel({ languages: design.languages ?? [design.language] }, dict.labels.languages);
  const isDefault = design.type === "invitation" && !!design.isDefault;
  /** A bilingual website's version in the other site language. */
  const otherLocale = locale === "ar" ? "en" : "ar";
  const otherLanguageDemo =
    demo && design.languages?.includes(otherLocale) ? routes.invitation(otherLocale, design.slug) : undefined;
  /** Other couples on the same website template. */
  const website = design.type === "invitation" ? design.website : undefined;
  const templateExamples = website
    ? templateInvitations.filter((i) => i.template === website.template && i.slug !== slug)
    : [];

  return (
    <>
      <JsonLd
        data={[
          {
            "@context": "https://schema.org",
            "@type": "CreativeWork",
            name: design.title[locale],
            description: design.description[locale],
            image: new URL(original.src, siteUrl).toString(),
            inLanguage: design.language,
            genre: dict.labels.categories[category],
            url: pageUrl,
            creator: { "@type": "Organization", name: "My Invite" },
          },
          {
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              {
                "@type": "ListItem",
                position: 1,
                name: dict.nav.home,
                item: new URL(localizedPath(locale), siteUrl).toString(),
              },
              {
                "@type": "ListItem",
                position: 2,
                name: dict.design.gallery,
                item: new URL(routes.designs(locale), siteUrl).toString(),
              },
              { "@type": "ListItem", position: 3, name: design.title[locale], item: pageUrl },
            ],
          },
        ]}
      />

      <div className="container-page pt-8 sm:pt-10">
        <nav aria-label={dict.design.breadcrumb} className="text-sm text-muted">
          <ol className="flex flex-wrap items-center gap-2">
            <li>
              <Link href={routes.designs(locale)} className="hover:text-gold">
                {dict.design.gallery}
              </Link>
            </li>
            <li aria-hidden>/</li>
            <li aria-current="page" className="text-ink">
              {design.title[locale]}
            </li>
          </ol>
        </nav>

        <div className="mt-8 grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] lg:gap-16">
          <div>
            <div
              className="relative rounded-[2rem] p-6 ring-1 ring-line sm:p-12"
              style={{
                background: `radial-gradient(90% 80% at 50% 30%, color-mix(in oklab, ${design.palette[0].hex} 30%, transparent), transparent 75%), linear-gradient(160deg, #141d35, #0b1122)`,
              }}
            >
              {/* Width is capped so height ≤ 78vh; the box is reserved from the aspect ratio (no shift). */}
              <div
                className="mx-auto"
                style={{ maxWidth: `min(100%, calc(78vh * ${original.width / original.height}))` }}
              >
                <Image
                  src={original.src}
                  alt={design.alt[locale]}
                  width={original.width}
                  height={original.height}
                  sizes={imageSizes.detail}
                  quality={80}
                  preload
                  fetchPriority="high"
                  placeholder="blur"
                  blurDataURL={original.blurDataURL}
                  className="h-auto w-full rounded-md shadow-lift"
                />
              </div>
            </div>
            <a
              href={original.src}
              target="_blank"
              rel="noopener"
              className="mt-3 inline-flex items-center gap-1.5 text-sm text-muted hover:text-gold"
            >
              <ExternalLink aria-hidden className="size-4" />
              {dict.design.viewOriginal}
            </a>
          </div>

          <div className="lg:pt-4">
            <div className="flex flex-wrap gap-2">
              {isDefault ? (
                <Badge tone="gold">
                  <Sparkles aria-hidden className="size-3.5" />
                  {dict.labels.defaultDesign}
                </Badge>
              ) : (
                design.featured && <Badge tone="gold">{dict.labels.featured}</Badge>
              )}
              <Badge>{design.type === "collection" ? dict.labels.collection : dict.labels.categories[category]}</Badge>
              <Badge>{languages}</Badge>
              {published ? (
                <Badge tone="confirmed">
                  <BadgeCheck aria-hidden className="size-3.5" />
                  {dict.labels.realAvailable}
                </Badge>
              ) : (
                <Badge tone={status === "confirmed" ? "confirmed" : "sample"}>
                  {status === "confirmed" ? dict.labels.confirmed : dict.labels.sample}
                </Badge>
              )}
              {demo && (
                <Badge tone="sample">
                  <CirclePlay aria-hidden className="size-3.5" />
                  {dict.labels.liveDemo}
                </Badge>
              )}
            </div>

            <h1 className="mt-5 font-display text-display font-semibold text-balance text-ink">
              {design.title[locale]}
            </h1>
            <p className="mt-2 text-lg text-gold">{design.style[locale]}</p>
            <p className="mt-5 text-lg text-pretty text-muted">{design.description[locale]}</p>

            {isDefault && (
              <p className="mt-6 flex gap-3 rounded-xl bg-gold/10 p-4 text-sm text-ink ring-1 ring-gold/40">
                <Sparkles aria-hidden className="mt-0.5 size-4 shrink-0 text-gold" />
                {dict.design.defaultNotice}
              </p>
            )}

            <p
              className={`mt-6 flex gap-3 rounded-xl p-4 text-sm ring-1 ${status === "confirmed" ? "bg-[#0f2a22] text-[#bdebd2] ring-[#1f5a45]" : "bg-[#2a2210] text-[#f2d9a8] ring-[#5c4a22]"}`}
            >
              {status === "confirmed" ? (
                <BadgeCheck aria-hidden className="mt-0.5 size-4 shrink-0" />
              ) : (
                <Info aria-hidden className="mt-0.5 size-4 shrink-0" />
              )}
              {published
                ? dict.design.publishedNotice
                : status === "confirmed"
                  ? dict.design.confirmedNotice
                  : dict.design.sampleNotice}
            </p>

            <dl className="mt-8 grid grid-cols-2 gap-x-6 gap-y-5 border-y border-white/10 py-6 text-sm sm:grid-cols-3">
              <div>
                <dt className="text-muted">{dict.design.category}</dt>
                <dd className="mt-1 font-medium">{dict.labels.categories[category]}</dd>
              </div>
              <div>
                <dt className="text-muted">{dict.design.language}</dt>
                <dd className="mt-1 font-medium">{languages}</dd>
              </div>
              <div className="col-span-2 sm:col-span-1">
                <dt className="text-muted">{dict.design.style}</dt>
                <dd className="mt-1 font-medium">{design.style[locale]}</dd>
              </div>
            </dl>

            <h2 className="mt-8 text-sm font-semibold">{dict.design.palette}</h2>
            <div className="mt-3">
              <Swatches swatches={design.palette.map((p) => ({ name: p.name[locale], hex: p.hex }))} showNames />
            </div>

            {design.type !== "collection" && (
              <>
                <h2 className="mt-8 text-sm font-semibold">{dict.design.features}</h2>
                <div className="mt-3">
                  <FeatureList features={design.features} labels={dict.labels.features} />
                </div>
              </>
            )}

            {published && (
              <div className="mt-8 flex flex-col items-center gap-5 rounded-2xl bg-surface p-5 ring-1 ring-line sm:flex-row">
                <a
                  href={published}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="shrink-0 rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
                >
                  {/* Generated from the configured URL, so it always matches the links on this page. */}
                  <QrCode
                    value={published}
                    label={`${dict.design.publishedQrAlt} ${dict.labels.newTab}`}
                    className="size-40 rounded-lg"
                  />
                </a>
                <div className="min-w-0 text-center sm:text-start">
                  <h2 className="font-semibold text-ink">{dict.design.publishedQrTitle}</h2>
                  <p className="mt-1 text-sm text-muted">{dict.design.publishedQrBody}</p>
                  <p className="mt-2 text-sm font-medium break-all text-gold" dir="ltr">
                    {published}
                  </p>
                </div>
              </div>
            )}

            <div className="mt-10 flex flex-wrap gap-3">
              {published && (
                <a href={published} target="_blank" rel="noopener noreferrer" className={buttonStyles({ size: "lg" })}>
                  <ExternalLink aria-hidden className="size-5" />
                  {dict.labels.openOriginal}
                  <span className="sr-only"> {dict.labels.newTab}</span>
                </a>
              )}
              {demo && (
                <ButtonLink href={demo} size="lg">
                  {design.type === "pass" ? dict.design.previewPass : dict.design.previewFull}
                  <ForwardArrow />
                </ButtonLink>
              )}
              {otherLanguageDemo && (
                <ButtonLink href={otherLanguageDemo} variant="outline" size="lg" hrefLang={otherLocale}>
                  <Languages aria-hidden className="size-5" />
                  {dict.design.otherLanguageVersion}
                </ButtonLink>
              )}
            </div>
          </div>
        </div>
      </div>

      {members.length > 0 && (
        <section className="container-page mt-20" aria-labelledby="members-title">
          <SectionHeading id="members-title" title={dict.design.collectionTitle} body={dict.design.collectionBody} />
          <ul className="mt-10 grid grid-cols-1 items-start gap-6 sm:grid-cols-2">
            {members.map((member) => {
              const item = toGalleryItem(member, locale);
              return (
                <li key={member.slug}>
                  <DesignCard
                    item={item}
                    labels={{
                      category: dict.labels.categories[item.category],
                      language: languagesLabel(item, dict.labels.languages),
                      preview: dict.labels.preview,
                      ...cardStatusLabels(dict),
                    }}
                  />
                </li>
              );
            })}
          </ul>
        </section>
      )}

      {demo && (
        <section className="mt-24 border-y border-white/[0.06] bg-bg-soft py-20" aria-labelledby="preview-title">
          <div className="container-page">
            <SectionHeading
              id="preview-title"
              title={dict.design.devicePreview}
              body={dict.design.devicePreviewBody}
              align="center"
            />
            <div className="mt-10">
              <DevicePreview
                src={demo}
                title={design.title[locale]}
                labels={{
                  ...dict.design.devices,
                  load: dict.design.loadPreview,
                  frameTitle: dict.design.previewFrameTitle,
                }}
              />
            </div>
          </div>
        </section>
      )}

      {templateExamples.length > 0 && (
        <section className="container-page mt-20" aria-labelledby="examples-title">
          <SectionHeading
            id="examples-title"
            title={dict.design.templateExamplesTitle}
            body={dict.design.templateExamplesBody}
          />
          <ul className="mt-8 grid gap-4 sm:grid-cols-2">
            {templateExamples.map((example) => {
              const names = example.couple[locale];
              const when = printedDate(example.event.date, locale);
              return (
                <li key={example.slug}>
                  <Link
                    href={routes.invitation(locale, example.slug)}
                    className="group flex items-center justify-between gap-4 rounded-2xl bg-[#102b18] p-5 ring-1 ring-[#d6b46a]/35 transition hover:ring-[#d6b46a]"
                  >
                    <span className="min-w-0">
                      <span className="block font-display text-2xl font-bold text-[#d6b46a]">
                        {names.first} {locale === "ar" ? "و" : "&"} {names.second}
                      </span>
                      <span className="mt-1 block text-sm text-[#f7f0e4]/85">
                        {when.weekday} {when.date} · {example.venue.city[locale]}
                      </span>
                      <span className="mt-1 block text-xs text-[#f7f0e4]/70">{dict.labels.sample}</span>
                    </span>
                    <ForwardArrow className="size-5 shrink-0 text-[#d6b46a] transition group-hover:translate-x-1 rtl:group-hover:-translate-x-1" />
                  </Link>
                </li>
              );
            })}
          </ul>
        </section>
      )}

      <section className="container-page mt-20" aria-labelledby="related-title">
        <SectionHeading id="related-title" title={dict.design.related} />
        <ul className="mt-10 grid grid-cols-1 items-start gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {related.map((item) => (
            <li key={item.slug}>
              <DesignCard
                item={item}
                labels={{
                  category: dict.labels.categories[item.category],
                  language: languagesLabel(item, dict.labels.languages),
                  preview: dict.labels.preview,
                  featured: dict.labels.featured,
                  ...cardStatusLabels(dict),
                }}
              />
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
