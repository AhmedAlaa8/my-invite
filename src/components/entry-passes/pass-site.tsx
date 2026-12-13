import { ListChecks, QrCode, ServerCog } from "lucide-react";
import Image from "next/image";
import { DetailsSection } from "@/components/invitations/event-sections";
import { Ornament } from "@/components/invitations/ornament";
import { nameClass, themeStyle } from "@/components/invitations/theme";
import { directionOf } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { cn } from "@/lib/utils";
import type { PassDesign } from "@/types";
import { ScanSimulation } from "./scan-simulation";

/**
 * A personal entry pass experience: a ticket-style digital pass, the original artwork,
 * entry instructions and a clearly labelled scanning walkthrough. Structurally distinct
 * from the invitation website (no RSVP or countdown — the pass is for the door).
 */
export function PassSite({ design }: { design: PassDesign }) {
  const lang = design.language;
  const dict = getDictionary(lang);
  const t = dict.microsite;
  const p = dict.pass;
  const { pass, event, theme } = design;
  const couple = pass.coupleNames ?? pass.couple?.map((c) => c.name).join(" و ");
  const instructions = pass.instructions.length ? pass.instructions : p.defaultInstructions;
  const art = design.images.original;

  return (
    <div lang={lang} dir={directionOf(lang)} style={themeStyle(theme)} className="min-h-dvh">
      <header className="text-(--inv-hero-ink)" style={{ background: "var(--inv-hero)" }}>
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 py-14 sm:py-20 lg:grid-cols-2">
          {/* The digital pass */}
          <div className="mx-auto w-full max-w-sm">
            <p className="mb-4 text-center text-sm text-(--inv-hero-muted)">{p.yourPass}</p>
            <article
              aria-labelledby="pass-title"
              className="relative overflow-hidden rounded-[1.75rem] bg-(--inv-surface) text-(--inv-ink) shadow-[0_40px_80px_-30px_rgb(0_0_0/0.55)] ring-1 ring-(--inv-line)"
            >
              <div className="px-7 pt-8 pb-6 text-center">
                {pass.blessing && <p className="font-arabic-display text-sm text-(--inv-strong)">{pass.blessing}</p>}
                {pass.monogram && (
                  <p className={cn(nameClass[theme.nameStyle], "!text-5xl text-(--inv-strong)")} aria-hidden>
                    {pass.monogram}
                  </p>
                )}
                <h1 id="pass-title" className="mt-2 text-lg font-semibold tracking-wide">
                  {pass.title}
                </h1>
                {couple && <p className={cn(nameClass[theme.nameStyle], "mt-1 !text-4xl")}>{couple}</p>}
                {pass.purposeLine && <p className="mt-2 text-sm text-(--inv-muted)">{pass.purposeLine}</p>}
              </div>

              {/* Perforation */}
              <div aria-hidden className="mx-6 border-t-2 border-dashed border-(--inv-line)" />

              <dl className="grid grid-cols-2 gap-x-4 gap-y-4 px-7 py-6 text-sm">
                {pass.holder && (
                  <div className="col-span-2">
                    <dt className="text-(--inv-muted)">{pass.holder.label}</dt>
                    <dd className="mt-0.5 text-xl font-semibold">{pass.holder.name}</dd>
                  </div>
                )}
                {event.datePrinted && (
                  <div>
                    <dt className="text-(--inv-muted)">{p.date}</dt>
                    <dd className="mt-0.5 font-semibold">
                      {event.weekdayPrinted && <span className="block font-normal">{event.weekdayPrinted}</span>}
                      <bdi>{event.datePrinted}</bdi>
                    </dd>
                  </div>
                )}
                {event.venue && (
                  <div>
                    <dt className="text-(--inv-muted)">{p.venue}</dt>
                    <dd className="mt-0.5 font-semibold">
                      {event.venue.name}
                      {event.venue.city && <span className="block font-normal">{event.venue.city}</span>}
                    </dd>
                  </div>
                )}
                {event.times?.map((time) => (
                  <div key={time.label}>
                    <dt className="text-(--inv-muted)">{time.label}</dt>
                    <dd className="mt-0.5 font-semibold">
                      <bdi>{time.display}</bdi>
                    </dd>
                  </div>
                ))}
                {pass.guestCount && (
                  <div>
                    <dt className="text-(--inv-muted)">{pass.guestCount.label}</dt>
                    <dd className="mt-0.5 font-semibold">{pass.guestCount.value}</dd>
                  </div>
                )}
                {pass.passId && (
                  <div>
                    <dt className="text-(--inv-muted)">{p.passId}</dt>
                    <dd className="mt-0.5 font-mono font-semibold" dir="ltr">
                      {pass.passId}
                    </dd>
                  </div>
                )}
              </dl>

              <div className="flex items-center gap-4 border-t border-(--inv-line) bg-(--inv-bg) px-7 py-5">
                <span className="inline-flex size-14 shrink-0 items-center justify-center rounded-xl border border-dashed border-(--inv-accent) text-(--inv-accent)">
                  <QrCode aria-hidden className="size-7" />
                </span>
                <p className="text-xs text-(--inv-muted)">{p.passQrDecorative}</p>
              </div>
              {event.status === "sample" && (
                <p className="bg-[#fdf1dc] px-7 py-2.5 text-center text-xs font-medium text-[#7a4b0c]">
                  {t.demoSample}
                </p>
              )}
            </article>
          </div>

          {/* The original pass artwork */}
          <figure className="mx-auto w-full max-w-[20rem]">
            <Image
              src={art.src}
              alt={design.alt[lang]}
              width={art.width}
              height={art.height}
              sizes="(min-width: 1024px) 20rem, 80vw"
              quality={80}
              preload
              fetchPriority="high"
              placeholder="blur"
              blurDataURL={art.blurDataURL}
              className="h-auto w-full rounded-xl shadow-[0_40px_80px_-30px_rgb(0_0_0/0.55)]"
            />
            <figcaption className="mt-3 text-center text-xs text-(--inv-hero-muted)">{t.artworkCaption}</figcaption>
          </figure>
        </div>
      </header>

      <main>
        <DetailsSection t={t} event={event} title={t.passDetailsTitle} dateNoteLanguage={lang} />

        <section aria-labelledby="instructions-title" className="reveal px-4 py-12">
          <div className="mx-auto max-w-2xl rounded-[2rem] border border-(--inv-line) bg-(--inv-surface) p-6 sm:p-8">
            <h2 id="instructions-title" className="flex items-center gap-2 font-display text-2xl font-semibold">
              <ListChecks aria-hidden className="size-6 text-(--inv-strong)" />
              {p.instructionsTitle}
            </h2>
            <ul className="mt-5 space-y-3">
              {instructions.map((line) => (
                <li key={line} className="flex gap-3">
                  <span aria-hidden className="mt-2.5 size-1.5 shrink-0 rotate-45 bg-(--inv-accent)" />
                  {line}
                </li>
              ))}
            </ul>
            {pass.closingLine && <p className="mt-6 text-center text-lg text-(--inv-strong)">{pass.closingLine}</p>}
          </div>
        </section>

        <section aria-labelledby="sim-title" className="reveal px-4 py-12">
          <div className="mx-auto grid max-w-5xl gap-6 lg:grid-cols-[1.4fr_1fr]">
            <ScanSimulation
              labels={{
                title: p.simTitle,
                badge: p.simBadge,
                body: p.simBody,
                start: p.simStart,
                reset: p.simReset,
                duplicate: p.simDuplicate,
                steps: p.simSteps,
                done: p.simDone,
                duplicateResult: p.simDuplicateResult,
              }}
            />
            <aside
              className="rounded-[2rem] border border-dashed border-(--inv-line) p-6 sm:p-8"
              aria-labelledby="backend-title"
            >
              <h2 id="backend-title" className="flex items-center gap-2 font-semibold">
                <ServerCog aria-hidden className="size-5 text-(--inv-strong)" />
                {p.backendTitle}
              </h2>
              <ul className="mt-4 space-y-2.5 text-sm text-(--inv-muted)">
                {p.backendItems.map((item) => (
                  <li key={item} className="flex gap-2.5">
                    <span aria-hidden className="mt-2 size-1.5 shrink-0 rounded-full bg-(--inv-accent)" />
                    {item}
                  </li>
                ))}
              </ul>
            </aside>
          </div>
        </section>
      </main>

      <footer className="px-4 pt-10 pb-14 text-center text-(--inv-hero-ink)" style={{ background: "var(--inv-hero)" }}>
        <Ornament />
        {couple && <p className={cn(nameClass[theme.nameStyle], "mt-4 !text-4xl")}>{couple}</p>}
        <p className="mt-8 text-xs tracking-[0.3em] text-(--inv-hero-muted) uppercase" dir="ltr">
          My Invite
        </p>
      </footer>
    </div>
  );
}
