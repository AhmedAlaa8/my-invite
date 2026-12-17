import { ArrowRight, ExternalLink, Heart, Mail, QrCode, ScanLine, Shirt, Timer, Users } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { directionOf } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { countdownTarget } from "@/lib/event-time";
import { cn } from "@/lib/utils";
import type { InvitationDesign } from "@/types";
import { Countdown } from "./countdown";
import { DetailsSection, VenueSection } from "./event-sections";
import { CornerFrame, Monogram, monogramInitials, Ornament, SectionTitle, Sprig } from "./ornament";
import { RsvpForm } from "./rsvp-form";
import { nameClass, themeStyle } from "./theme";

const STRIP_ICONS = { countdown: Timer, guests: Users, pass: QrCode, invite: Mail } as const;

/**
 * The invitation website, rendered from configuration alone: a deep top bar with the couple's
 * monogram, a cover arch over the card's own artwork, a floating countdown, details, venue,
 * RSVP, the original card with its QR, and a closing footer — all in the design's palette.
 * Language and direction follow the design; sections without data are omitted.
 */
export function InvitationSite({
  design,
  back,
}: {
  design: InvitationDesign;
  /** Link back to the portfolio's design page, labelled in the visitor's language. */
  back?: { href: string; label: string };
}) {
  const lang = design.language;
  const dict = getDictionary(lang);
  const t = dict.microsite;
  const { invitation: inv, event, theme } = design;
  const [first, second] = inv.couple;
  const names = `${first.name} ${inv.joiner} ${second.name}`;
  const art = design.images.original;
  const countdown = countdownTarget(event);
  const sample = event.status === "sample";
  const qr = design.qr;
  const verifiedQr = qr?.kind === "verified" && qr.destination && design.images.qr;

  const nav = [
    { href: "#top", label: t.navHome },
    { href: "#details", label: t.navDetails },
    ...(event.venue ? [{ href: "#venue", label: t.navVenue }] : []),
  ];

  return (
    <div id="top" lang={lang} dir={directionOf(lang)} style={themeStyle(theme)} className="min-h-dvh">
      {/* ── Top bar ── */}
      <nav
        aria-label={t.navHome}
        className="sticky top-0 z-40 bg-(--inv-deep)/95 text-(--inv-on-deep) shadow-[0_8px_24px_-16px_rgb(0_0_0/0.8)] backdrop-blur"
      >
        <div className="relative mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4">
          <div className="flex items-center gap-1">
            {back && (
              <Link
                href={back.href}
                className="me-1 inline-flex size-9 items-center justify-center rounded-full ring-1 ring-white/20 transition hover:ring-(--inv-accent)"
              >
                <ArrowRight aria-hidden className="size-4 ltr:-scale-x-100" />
                <span className="sr-only">{back.label}</span>
              </Link>
            )}
            <ul className="hidden items-center gap-1 text-sm md:flex">
              {nav.map((item) => (
                <li key={item.href}>
                  <a href={item.href} className="rounded-full px-3 py-2 opacity-85 transition hover:opacity-100">
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <a href="#top" className="absolute left-1/2 -translate-x-1/2" aria-label={names}>
            <Monogram initials={inv.monogram?.replace(" ", " & ") ?? monogramInitials([first.name, second.name])} />
          </a>
          {inv.rsvp.enabled && (
            <a
              href="#rsvp"
              className="inline-flex h-9 items-center gap-1.5 rounded-full bg-[#fbf6ea] px-4 text-sm font-semibold text-(--inv-deep) shadow transition hover:bg-white"
            >
              <Heart aria-hidden className="size-3.5" />
              {t.navRsvp}
            </a>
          )}
        </div>
      </nav>

      {/* ── Cover: the card's artwork behind a deep arch holding the names ── */}
      <header
        aria-labelledby="couple"
        className="relative isolate flex flex-col items-center overflow-hidden px-5 pt-12 pb-24"
        style={{ background: "var(--inv-hero)" }}
      >
        <div
          aria-hidden
          className="absolute inset-0 -z-20"
          style={{
            maskImage: "linear-gradient(to bottom, #000 70%, transparent)",
            WebkitMaskImage: "linear-gradient(to bottom, #000 70%, transparent)",
          }}
        >
          <Image
            src={art.src}
            alt=""
            fill
            sizes="100vw"
            quality={60}
            preload
            fetchPriority="high"
            className="scale-110 object-cover opacity-80 blur-[3px]"
          />
        </div>
        <div
          aria-hidden
          className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_50%_40%,transparent_30%,rgb(0_0_0/0.18))]"
        />

        <div className="relative w-[min(23rem,88vw)] rounded-t-[999px] border border-(--inv-accent)/80 bg-(--inv-deep) px-6 pt-20 pb-12 text-center text-(--inv-on-deep) shadow-[0_40px_80px_-30px_rgb(0_0_0/0.65)]">
          <div
            aria-hidden
            className="pointer-events-none absolute inset-2 rounded-t-[999px] border border-(--inv-accent)/35"
          />
          <Monogram
            className="-mt-8 mb-2 size-16"
            initials={inv.monogram?.replace(" ", " & ") ?? monogramInitials([first.name, second.name])}
          />
          {inv.blessing && (
            <p className="font-arabic-display text-sm leading-relaxed text-(--inv-accent)">{inv.blessing}</p>
          )}
          <p className="mt-2 font-display text-2xl font-bold text-(--inv-on-deep)">{t.weddingInvitation}</p>
          <Ornament className="mt-1" />
          <h1 id="couple" tabIndex={-1} className="mt-2 text-(--inv-accent) outline-none">
            <span className={cn(nameClass[theme.nameStyle], "block !text-[clamp(2.4rem,11vw,3.4rem)]")}>{names}</span>
          </h1>
          {(first.lineage || second.lineage) && (
            <p className="mt-1 text-xs text-(--inv-on-deep)/75">
              {[first.lineage, second.lineage].filter(Boolean).join(" · ")}
            </p>
          )}
          <Ornament className="mt-3" />
          <p className="mx-auto mt-3 max-w-60 text-sm leading-relaxed text-(--inv-on-deep)/85">
            {inv.invitationLine}
            {inv.secondaryLine && <span className="block">{inv.secondaryLine}</span>}
          </p>
        </div>
      </header>

      {/* ── Floating countdown card ── */}
      {countdown && (
        <div className="relative z-10 -mt-16 px-4">
          <div className="relative mx-auto max-w-md rounded-2xl bg-(--inv-surface) px-4 pt-7 pb-5 shadow-[0_24px_50px_-24px_rgb(0_0_0/0.5)] ring-1 ring-(--inv-line)">
            <p className="absolute -top-3.5 left-1/2 -translate-x-1/2 rounded-full bg-(--inv-surface) px-4 py-1 text-xs font-semibold whitespace-nowrap text-(--inv-deep) ring-1 ring-(--inv-accent)/60">
              {sample ? t.sampleCountdownLabel : countdown.mode === "day" ? t.countdownUntilDay : t.countdownLabel}
            </p>
            <Countdown
              target={countdown.at}
              labels={{
                days: t.days,
                hours: t.hours,
                minutes: t.minutes,
                seconds: t.seconds,
                passed: t.countdownPassed,
              }}
            />
          </div>
        </div>
      )}

      <main>
        <DetailsSection t={t} event={event} title={t.detailsTitle} dateNoteLanguage={lang} />
        <VenueSection t={t} event={event} />

        {/* Optional story / schedule / dress code / gallery — rendered only when supplied. */}
        {inv.story && (
          <section aria-labelledby="story-title" className="reveal px-4 pb-12">
            <SectionTitle id="story-title">{t.storyTitle}</SectionTitle>
            <p className="mx-auto mt-6 max-w-2xl text-center leading-relaxed text-(--inv-muted)">{inv.story}</p>
          </section>
        )}
        {inv.schedule && inv.schedule.length > 0 && (
          <section aria-labelledby="schedule-title" className="reveal px-4 pb-12">
            <SectionTitle id="schedule-title">{t.scheduleTitle}</SectionTitle>
            <ol className="mx-auto mt-6 max-w-md divide-y divide-(--inv-accent)/25">
              {inv.schedule.map((item) => (
                <li key={item.time + item.title} className="flex gap-5 py-3">
                  <bdi className="w-20 shrink-0 font-semibold text-(--inv-deep)">{item.time}</bdi>
                  <div>
                    <p className="font-semibold">{item.title}</p>
                    {item.description && <p className="text-sm text-(--inv-muted)">{item.description}</p>}
                  </div>
                </li>
              ))}
            </ol>
          </section>
        )}
        {inv.dressCode && (
          <section aria-labelledby="dress-title" className="reveal px-4 pb-12 text-center">
            <SectionTitle id="dress-title">{t.dressCodeTitle}</SectionTitle>
            <p className="mx-auto mt-6 flex max-w-xl items-center justify-center gap-2 text-(--inv-muted)">
              <Shirt aria-hidden className="size-5 text-(--inv-deep)" />
              {inv.dressCode}
            </p>
          </section>
        )}
        {inv.gallery && inv.gallery.length > 0 && (
          <section aria-labelledby="gallery-title" className="reveal px-4 pb-12">
            <SectionTitle id="gallery-title">{t.galleryTitle}</SectionTitle>
            <ul className="mx-auto mt-6 grid max-w-5xl grid-cols-2 gap-3 sm:grid-cols-3">
              {inv.gallery.map((photo) => (
                <li key={photo.src} className="relative aspect-square overflow-hidden rounded-xl">
                  <Image src={photo.src} alt="" fill sizes="(min-width: 640px) 30vw, 45vw" className="object-cover" />
                </li>
              ))}
            </ul>
          </section>
        )}

        {/* ── RSVP: the deep card with botanical corners ── */}
        {inv.rsvp.enabled && (
          <section id="rsvp" aria-labelledby="rsvp-title" className="reveal scroll-mt-16 px-4 pb-12">
            <div className="relative mx-auto max-w-3xl overflow-hidden rounded-2xl bg-(--inv-deep) px-5 pt-9 pb-8 text-(--inv-on-deep) shadow-[0_30px_60px_-30px_rgb(0_0_0/0.6)] sm:px-10">
              <Sprig className="absolute start-3 top-4 h-6 w-20 rotate-[35deg] opacity-80" />
              <Sprig flip className="absolute end-3 bottom-4 h-6 w-20 rotate-[35deg] opacity-80" />
              <div className="text-center">
                <div className="flex items-center justify-center gap-3">
                  <Sprig flip />
                  <h2
                    id="rsvp-title"
                    className="font-display text-[clamp(1.6rem,5.5vw,2.1rem)] font-bold text-(--inv-accent)"
                  >
                    {t.navRsvp}
                  </h2>
                  <Sprig />
                </div>
                <p className="mt-1 text-sm text-(--inv-on-deep)/80">{t.rsvpBody}</p>
              </div>
              {inv.rsvp.liveUrl && (
                <a
                  href={inv.rsvp.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mx-auto mt-5 flex w-fit items-center gap-2 rounded-full border border-(--inv-accent)/60 px-4 py-2 text-sm text-(--inv-accent) transition hover:bg-white/5"
                >
                  <ExternalLink aria-hidden className="size-4 shrink-0" />
                  {t.rsvpLive}
                </a>
              )}
              <div className="relative mt-6">
                <RsvpForm designSlug={design.slug} labels={{ rsvp: dict.rsvp, form: dict.form }} />
              </div>
            </div>
          </section>
        )}

        {/* ── The original card and its QR ── */}
        <section aria-labelledby="card-title" className="reveal px-4 pb-12">
          <SectionTitle id="card-title">{t.cardAndQrTitle}</SectionTitle>
          <div className="mx-auto mt-8 grid max-w-3xl items-center gap-8 sm:grid-cols-2">
            <figure>
              <div className="mx-auto max-w-[18rem] rounded-xl bg-(--inv-surface) p-2.5 shadow-[0_24px_50px_-28px_rgb(0_0_0/0.5)] ring-1 ring-(--inv-accent)/30">
                <Image
                  src={art.src}
                  alt={design.alt[lang]}
                  width={art.width}
                  height={art.height}
                  sizes="18rem"
                  quality={80}
                  placeholder={art.blurDataURL ? "blur" : "empty"}
                  blurDataURL={art.blurDataURL}
                  className="h-auto w-full rounded-lg"
                />
              </div>
              <figcaption className="mt-3 text-center">
                <a
                  href={art.src}
                  target="_blank"
                  rel="noopener"
                  className="inline-flex items-center gap-1.5 text-sm text-(--inv-muted) hover:text-(--inv-deep)"
                >
                  <ExternalLink aria-hidden className="size-3.5" />
                  {t.openArtwork}
                </a>
              </figcaption>
            </figure>
            {qr && (
              <div className="text-center">
                {verifiedQr ? (
                  <>
                    <CornerFrame className="mx-auto w-fit">
                      {/* The exact QR pixels from the artwork: never re-encoded or regenerated. */}
                      <Image
                        src={design.images.qr!.src}
                        width={design.images.qr!.width}
                        height={design.images.qr!.height}
                        alt={t.qrAlt}
                        unoptimized
                        className="qr-crisp size-40 rounded-md bg-white"
                      />
                    </CornerFrame>
                    {qr.caption && <p className="mt-3 font-semibold text-(--inv-deep)">{qr.caption}</p>}
                    <p className="mt-2 text-sm text-(--inv-muted)">{t.qrVerifiedBody}</p>
                    <p className="mt-1 text-sm font-medium break-all" dir="ltr">
                      {qr.destination}
                    </p>
                    <a
                      href={qr.destination}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-4 inline-flex h-10 items-center gap-2 rounded-full bg-(--inv-deep) px-5 text-sm font-medium text-(--inv-on-deep) transition hover:brightness-125"
                    >
                      <ExternalLink aria-hidden className="size-4" />
                      {t.qrOpen}
                    </a>
                  </>
                ) : (
                  <CornerFrame className="mx-auto max-w-xs">
                    <ScanLine aria-hidden strokeWidth={1.3} className="mx-auto size-12 text-(--inv-accent)" />
                    <p className="mt-3 text-sm text-(--inv-muted)">{t.qrDecorativeBody}</p>
                  </CornerFrame>
                )}
              </div>
            )}
          </div>
          {inv.notes && inv.notes.length > 0 && (
            <ul className="mx-auto mt-8 flex max-w-xl flex-wrap justify-center gap-x-6 gap-y-2 text-sm text-(--inv-muted)">
              {inv.notes.map((note) => (
                <li key={note} className="flex items-center gap-2">
                  <span aria-hidden className="size-1.5 rotate-45 bg-(--inv-accent)" />
                  {note}
                </li>
              ))}
            </ul>
          )}
        </section>

        {/* ── Features strip ── */}
        <section aria-label={t.weddingInvitation} className="border-t border-(--inv-line) px-4 py-8">
          <ul className="mx-auto grid max-w-3xl grid-cols-2 gap-y-6 sm:grid-cols-4 sm:divide-x sm:divide-(--inv-line)">
            {t.featureStrip.map((item) => {
              const Icon = STRIP_ICONS[item.key as keyof typeof STRIP_ICONS] ?? Mail;
              return (
                <li key={item.key} className="flex flex-col items-center gap-2 px-2 text-center">
                  <Icon aria-hidden strokeWidth={1.5} className="size-6 text-(--inv-accent)" />
                  <span className="text-sm font-medium text-(--inv-deep)">{item.label}</span>
                </li>
              );
            })}
          </ul>
        </section>
      </main>

      {/* ── Closing ── */}
      <footer className="relative overflow-hidden bg-(--inv-deep) px-4 pt-10 pb-12 text-center text-(--inv-on-deep)">
        <Ornament />
        <p className={cn(nameClass[theme.nameStyle], "mt-3 !text-[clamp(2rem,8vw,3rem)] text-(--inv-accent)")}>
          {names}
        </p>
        <p className="mt-2 text-sm text-(--inv-on-deep)/80">{t.thanks}</p>
        <p className="mt-8 text-[0.65rem] tracking-[0.35em] text-(--inv-on-deep)/60 uppercase" dir="ltr">
          My Invite
        </p>
      </footer>
    </div>
  );
}
