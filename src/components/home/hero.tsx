import Image from "next/image";
import {
  Eye,
  FileSpreadsheet,
  FileText,
  GraduationCap,
  Heart,
  LayoutGrid,
  type LucideIcon,
  QrCode,
  Sparkles,
  Users,
} from "lucide-react";
import { ButtonLink } from "@/components/ui/button";
import { PhoneFrame } from "@/components/ui/phone-frame";
import type { Dictionary } from "@/i18n/get-dictionary";
import { withBasePath } from "@/lib/base-path";
import { routes } from "@/lib/routes";
import type { Design, ImageAsset, Locale } from "@/types";

/**
 * The image in the hero phone: the owner's Yousef & Maryam website design, made at the phone
 * screen's own proportions (881×1786 ≈ 393×798, the screen below the status bar), so it fills
 * the screen exactly with nothing cut from any side. `background` colours the status bar to
 * match its top bar. To change it: same proportions, replace the file and these values.
 */
export const HERO_PHONE_SCREEN: ImageAsset & { background: string } = {
  src: withBasePath("/images/hero/phone-screen.c1fb04ee.webp"),
  width: 881,
  height: 1786,
  background: "#192e19",
};

const SERVICE_ICONS: Record<string, LucideIcon> = {
  qr: QrCode,
  attendance: Users,
  excel: FileSpreadsheet,
  pdf: FileText,
};

const OCCASION_ICONS: Record<string, LucideIcon> = {
  wedding: Heart,
  graduation: GraduationCap,
  private: Sparkles,
};

/**
 * Dark hero: the offer (headline, services, occasions and calls to action) beside a
 * composition of three — a phone in the middle whose whole screen shows an invitation
 * website, and two invitation cards tilted behind it, one on each side.
 *
 * Desktop: copy in the first column, the composition spanning the second. Mobile: headline
 * and calls to action first, then the composition, then services and occasions.
 */
export function Hero({
  locale,
  dict,
  sides,
  defaultHref,
  screen = HERO_PHONE_SCREEN,
}: {
  locale: Locale;
  dict: Dictionary;
  /** The invitation the phone screen shows (Yousef & Maryam). */
  defaultHref: string;
  /** The two invitations shown behind the phone. */
  sides: [Design, Design];
  screen?: ImageAsset & { background: string };
}) {
  const t = dict.home;
  return (
    <section className="theme-dark relative overflow-hidden bg-bg" aria-labelledby="hero-title">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(60rem_34rem_at_50%_-12%,rgb(23_63_53/0.5),transparent_70%),radial-gradient(44rem_30rem_at_50%_118%,rgb(23_63_53/0.45),transparent_70%),radial-gradient(26rem_18rem_at_88%_78%,rgb(214_170_96/0.08),transparent_70%)]"
      />
      <div className="container-page relative grid items-center gap-x-14 py-12 sm:py-16 lg:grid-cols-[minmax(0,1.08fr)_minmax(0,1fr)] lg:grid-rows-[1fr_auto_auto_auto_1fr] lg:py-20">
        <div className="max-w-2xl lg:col-start-1 lg:row-start-2">
          <p className="eyebrow flex animate-rise items-center gap-3">
            <span aria-hidden className="h-px w-8 bg-gold/60" />
            {t.heroEyebrow}
            <span aria-hidden className="h-px w-14 bg-gold/60" />
          </p>
          {/*
            One face, one size, two lines: ivory lead, gold promise. Solid colours, not gradient-clipped
            text, so the headline looks the same under browser dark modes and contrast settings.
          */}
          <h1
            id="hero-title"
            className="mt-5 animate-rise font-display text-[clamp(2.3rem,1.5rem+3.2vw,4rem)] leading-[1.15] font-bold text-balance [animation-delay:80ms] [&:lang(ar)]:font-sans [&:lang(ar)]:leading-[1.4]"
          >
            <span className="block text-[#f3ead8]">{t.heroTitleLead}</span>
            <span className="block text-[#e2c27e]">{t.heroTitleAccent}</span>
          </h1>
          <p className="mt-5 max-w-xl animate-rise text-lg text-pretty text-ivory/75 [animation-delay:160ms] [&:lang(ar)]:leading-loose">
            {t.heroBody}
          </p>
        </div>

        <div className="mt-8 flex animate-rise flex-col gap-3 [animation-delay:240ms] sm:flex-row sm:flex-wrap lg:col-start-1 lg:row-start-4 lg:mt-9">
          <ButtonLink href={defaultHref} size="lg" className="group w-full hover:-translate-y-0.5 sm:w-auto">
            <Eye aria-hidden className="size-[1.15rem] shrink-0" strokeWidth={1.8} />
            {t.heroSecondary}
          </ButtonLink>
          <ButtonLink
            href={routes.designs(locale)}
            variant="outline"
            size="lg"
            className="w-full bg-bg/40 hover:-translate-y-0.5 sm:w-auto"
          >
            <LayoutGrid aria-hidden className="size-[1.05rem] shrink-0 text-gold" strokeWidth={1.8} />
            {t.heroPrimary}
          </ButtonLink>
        </div>

        <div className="order-1 mt-10 max-w-2xl lg:order-none lg:col-start-1 lg:row-start-3 lg:mt-9">
          <ul
            aria-label={t.heroServicesLabel}
            className="grid grid-cols-2 overflow-hidden rounded-2xl border border-gold/20 bg-[linear-gradient(180deg,rgb(16_42_34/0.55),rgb(7_18_14/0.6))] shadow-[0_24px_50px_-30px_rgb(0_0_0/0.9)] sm:grid-cols-4"
          >
            {t.heroServices.map((service, i) => {
              const Icon = SERVICE_ICONS[service.key] ?? Sparkles;
              return (
                <li
                  key={service.key}
                  className="group flex animate-rise flex-col items-center gap-2 border-gold/12 px-3 py-5 text-center even:border-s nth-[n+3]:border-t sm:not-first:border-s sm:nth-[n+3]:border-t-0"
                  style={{ animationDelay: `${320 + i * 90}ms` }}
                >
                  <span className="grid size-11 place-items-center rounded-full border border-gold/30 bg-emerald/60 text-gold transition-colors duration-300 group-hover:border-gold/60 group-hover:bg-emerald">
                    <Icon aria-hidden className="size-5" strokeWidth={1.6} />
                  </span>
                  <p className="mt-1 font-display text-[1.05rem] leading-snug font-bold text-[#e2c27e] [&:lang(ar)]:font-sans [&:lang(ar)]:text-[0.98rem]">
                    {service.title}
                  </p>
                  <p className="text-[0.8rem] leading-relaxed text-ivory/70">{service.body}</p>
                </li>
              );
            })}
          </ul>

          <div className="mt-4 flex animate-rise flex-wrap items-center gap-x-4 gap-y-3 rounded-2xl border border-gold/15 px-4 py-3.5 [animation-delay:700ms]">
            <p className="text-sm text-ivory/65">{t.heroOccasionsLabel}</p>
            <ul className="flex flex-wrap gap-2">
              {t.heroOccasions.map((occasion) => {
                const Icon = OCCASION_ICONS[occasion.key] ?? Sparkles;
                return (
                  <li
                    key={occasion.key}
                    className="inline-flex items-center gap-1.5 rounded-full border border-gold/25 bg-emerald/30 px-3 py-1 text-sm text-gold-bright"
                  >
                    <Icon aria-hidden className="size-3.5 shrink-0 text-gold" strokeWidth={1.8} />
                    {occasion.label}
                  </li>
                );
              })}
            </ul>
          </div>
        </div>

        {/* Three: card · phone · card. The phone is centred and in front. */}
        <div className="relative mx-auto mt-10 flex w-full max-w-[34rem] animate-settle items-center justify-center py-6 [animation-delay:120ms] lg:col-start-2 lg:row-span-full lg:mt-0">
          <div
            aria-hidden
            className="absolute size-[22rem] rounded-full bg-[radial-gradient(closest-side,rgb(214_179_115/0.16),transparent)] sm:size-[28rem]"
          />
          <div aria-hidden className="absolute size-[24rem] rounded-full border border-gold/15 sm:size-[30rem]" />
          <div aria-hidden className="absolute inset-x-20 bottom-2 h-12 rounded-[50%] bg-black/60 blur-2xl" />

          {sides.map((design, i) => {
            const thumb = design.images.thumbnail;
            return (
              <div
                key={design.slug}
                aria-hidden
                className={
                  i === 0
                    ? "absolute start-0 top-1/2 w-[36%] -translate-y-[45%] -rotate-[11deg] rtl:rotate-[11deg]"
                    : "absolute end-0 top-1/2 w-[36%] -translate-y-[40%] rotate-[11deg] rtl:-rotate-[11deg]"
                }
              >
                <Image
                  src={thumb.src}
                  alt=""
                  width={thumb.width}
                  height={thumb.height}
                  sizes="(min-width: 640px) 12rem, 34vw"
                  quality={70}
                  loading="eager"
                  className="h-auto w-full rounded-lg shadow-[0_30px_60px_-18px_rgb(0_0_0/0.9)] ring-1 ring-white/10"
                />
              </div>
            );
          })}

          <PhoneFrame className="relative z-10 w-[min(15.5rem,56vw)] sm:w-[17rem]">
            <div aria-hidden className="absolute inset-0" style={{ background: screen.background }} />
            {/* Status bar, then the invitation website filling the rest of the screen. */}
            <div
              aria-hidden
              dir="ltr"
              className="absolute inset-x-0 top-0 z-10 flex h-[13.7cqi] items-start justify-between px-[8cqi] pt-[3.4cqi] text-[3.8cqi] font-semibold text-white"
              style={{ background: screen.background }}
            >
              <span>9:41</span>
              <span className="flex items-end gap-[0.5cqi]">
                {[1.2, 1.8, 2.4, 3].map((h) => (
                  <span key={h} className="w-[0.8cqi] rounded-[0.3cqi] bg-current" style={{ height: `${h}cqi` }} />
                ))}
              </span>
            </div>
            <div className="absolute inset-x-0 top-[13.7cqi] bottom-0 overflow-hidden">
              <Image
                src={screen.src}
                alt={dict.home.heroDeviceLabel}
                width={screen.width}
                height={screen.height}
                // Served as-is: already sized for the screen; re-encoding would soften the small text.
                unoptimized
                preload
                fetchPriority="high"
                className="h-full w-full object-cover object-top"
              />
            </div>
          </PhoneFrame>
        </div>
      </div>
    </section>
  );
}
