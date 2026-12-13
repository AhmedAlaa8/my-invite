import Image from "next/image";
import { zonedInstant } from "@/lib/event-time";
import { cn } from "@/lib/utils";
import { GARDEN_ARCH_ASSETS } from "./assets";
import { CountdownTimer } from "./countdown-timer";
import { ArchCrest, CornerFiligree, GoldDivider, MASONRY_BACKGROUND } from "./ornaments";
import { typography, type GardenArchView } from "./view";

type Side = "left" | "right";

const GARDEN: Record<Side, string> = {
  left: GARDEN_ARCH_ASSETS.gardenLeft,
  right: GARDEN_ARCH_ASSETS.gardenRight,
};

/**
 * Lantern centres inside each garden picture (percent of its 236×560 frame), lit with a soft
 * flickering glow on wide screens, where the pictures show at their own proportions.
 */
const LANTERNS: Record<Side, { x: number; y: number; size: number }[]> = {
  left: [
    { x: 40, y: 70, size: 70 },
    { x: 59, y: 36, size: 40 },
  ],
  right: [
    { x: 54, y: 76, size: 62 },
    { x: 31, y: 32, size: 40 },
  ],
};

/** Phones: the jasmine of each picture's top corner drapes over the arch's shoulder. */
const OVERHANG_MASK: Record<Side, string> = {
  left: "radial-gradient(95% 46% at 0% 0%, #000 50%, transparent 78%)",
  right: "radial-gradient(95% 46% at 100% 0%, #000 50%, transparent 78%)",
};

/** Wide screens: each picture fades out on its outer edge into the soft-focus garden. */
const WIDE_MASK: Record<Side, string> = {
  left: "linear-gradient(to right, transparent, #000 30%), linear-gradient(to bottom, #000 72%, transparent 97%)",
  right: "linear-gradient(to left, transparent, #000 30%), linear-gradient(to bottom, #000 72%, transparent 97%)",
};

/** Soft-focus garden: fades out well before its bottom, so the hero never ends in a hard edge. */
const BACKDROP_MASK = "linear-gradient(to bottom, #000 55%, transparent 92%)";

const side = (s: Side, left: string, right: string) => (s === "left" ? left : right);

/** Phones: a garden picture at each screen edge, partly behind the arch. */
function PhoneGarden({ s, front }: { s: Side; front?: boolean }) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute top-0 h-[min(100%,40rem)] w-[42%] sm:w-[34%] md:hidden ${side(s, "left-0", "right-0")} ${front ? "z-20" : "z-0"}`}
      style={front ? { maskImage: OVERHANG_MASK[s], WebkitMaskImage: OVERHANG_MASK[s] } : undefined}
    >
      <Image
        src={GARDEN[s]}
        alt=""
        fill
        preload={!front}
        fetchPriority="high"
        sizes="(min-width: 640px) 34vw, 42vw"
        className={`object-cover ${side(s, "object-[0%_0%]", "object-[100%_0%]")}`}
      />
    </div>
  );
}

/** Wide screens: a garden picture at its own proportions against each side of the arch. */
function WideGarden({ s }: { s: Side }) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute top-0 hidden aspect-[236/560] h-[36rem] md:block ${side(s, "right-[calc(50%+16rem)]", "left-[calc(50%+16rem)]")} lg:h-[37.5rem] ${side(s, "lg:right-[calc(50%+16.75rem)]", "lg:left-[calc(50%+16.75rem)]")}`}
      style={{
        maskImage: WIDE_MASK[s],
        WebkitMaskImage: WIDE_MASK[s],
        maskComposite: "intersect",
        WebkitMaskComposite: "source-in",
      }}
    >
      <Image src={GARDEN[s]} alt="" fill sizes="252px" className="object-cover" />
      {LANTERNS[s].map((l) => (
        <span
          key={`${l.x}-${l.y}`}
          className="absolute aspect-square -translate-1/2 rounded-full bg-[radial-gradient(circle,rgb(255_205_120/0.55),rgb(255_190_100/0.18)_40%,transparent_68%)] mix-blend-screen motion-safe:animate-[ym-flicker_4.5s_ease-in-out_infinite]"
          style={{ left: `${l.x}%`, top: `${l.y}%`, width: `${l.size}%` }}
        />
      ))}
    </div>
  );
}

/**
 * Night garden arcade: jasmine, cream columns and lanterns on both sides of a deep green arch
 * that holds the invitation text; the countdown card rests on the arch's foot.
 */
export function HeroSection({ view }: { view: GardenArchView }) {
  const { invitation, copy, names, locale } = view;
  const { event, countdown } = invitation;
  const target = zonedInstant(event.date, event.time, event.timeZone);
  const type = typography[locale];

  return (
    <section
      id="home"
      aria-labelledby="ym-names"
      className={cn("relative overflow-hidden bg-(--ym-ivory)", countdown.enabled ? "pb-8 md:pb-10" : "pb-10 md:pb-14")}
    >
      {/* Wide screens: the garden continues in soft focus to the edges of the screen. */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 hidden h-[37.5rem] md:block lg:h-[39rem]"
        style={{ maskImage: BACKDROP_MASK, WebkitMaskImage: BACKDROP_MASK }}
      >
        {(["left", "right"] as const).map((s) => (
          <div key={s} className={`absolute inset-y-0 w-1/2 overflow-hidden ${side(s, "left-0", "right-0")}`}>
            <Image
              src={GARDEN[s]}
              alt=""
              fill
              sizes="64px"
              className={`scale-110 object-cover blur-lg brightness-[0.78] ${side(s, "object-left", "object-right")}`}
            />
          </div>
        ))}
        {/* Night falls toward the screen edges; lantern warmth stays near the arch. */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgb(16_43_24/0.45),transparent_28%,transparent_72%,rgb(16_43_24/0.45))]" />
        <div className="absolute inset-0 bg-[radial-gradient(45%_70%_at_50%_35%,rgb(255_210_140/0.3),transparent_75%)]" />
      </div>

      <PhoneGarden s="left" />
      <PhoneGarden s="right" />
      <PhoneGarden s="left" front />
      <PhoneGarden s="right" front />
      <WideGarden s="left" />
      <WideGarden s="right" />

      {/* The garden settles into the ivory floor. */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 z-0 h-[min(100%,40rem)] bg-[linear-gradient(to_bottom,transparent_68%,var(--ym-ivory)_98%)] md:h-[39rem] md:bg-[linear-gradient(to_bottom,transparent_60%,var(--ym-ivory)_90%)] lg:h-[40.5rem]"
      />

      {/* Arch: carved cream masonry and two columns framing a deep green opening. */}
      <div className="relative z-10 mx-auto w-[calc(100%-3rem)] max-w-[36rem] rounded-t-[50%_10rem] bg-[linear-gradient(to_bottom,#f6eedf,#eadfc8_55%,#dccaa6)] px-[5%] pt-2 shadow-[0_0_50px_rgb(255_214_140/0.45),inset_0_0_0_1px_rgb(167_138_69/0.25)] sm:w-[62%] md:w-[34.5rem] lg:w-[36rem]">
        <div
          aria-hidden="true"
          className="absolute inset-0 rounded-[inherit] opacity-[0.13]"
          style={{ backgroundImage: MASONRY_BACKGROUND, backgroundSize: "28px 28px" }}
        />
        {(["left", "right"] as const).map((s) => (
          <div
            key={s}
            aria-hidden="true"
            className={`absolute top-[46%] bottom-0 w-[5%] bg-[linear-gradient(to_right,#ddcdab,#f5ecdc_45%,#e2d3b5)] shadow-[inset_0_0_0_1px_rgb(167_138_69/0.15)] ${side(s, "left-0", "right-0")}`}
          >
            {/* capital */}
            <span className="absolute -inset-x-[3px] -top-2 h-2 rounded-t-[2px] border-b border-(--ym-gold-muted)/40 bg-[linear-gradient(to_bottom,#f7efe0,#ddcdab)]" />
          </div>
        ))}

        <div
          className={cn(
            "relative rounded-t-[50%_9rem] bg-[radial-gradient(85%_55%_at_50%_30%,#234c31_0%,var(--ym-green)_50%,var(--ym-forest)_100%)] px-4 pt-[3.4rem] text-center shadow-[inset_0_0_0_1.5px_rgb(214_180_106/0.55),inset_0_22px_44px_rgb(0_0_0/0.4)] md:pt-[3.9rem]",
            countdown.enabled ? "pb-24 sm:pb-28" : "pb-12",
          )}
        >
          {/* Second, finer gold line following the opening. */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-[7px] top-[7px] bottom-0 rounded-t-[50%_8.6rem] border border-b-0 border-(--ym-gold)/30"
          />
          <ArchCrest className="absolute top-3 left-1/2 w-12 -translate-x-1/2 text-(--ym-gold)/85" />

          <p className={cn("leading-tight text-(--ym-ivory)", type.eyebrow)}>{copy.eyebrow}</p>
          <GoldDivider className="mx-auto mt-3.5 w-40 text-(--ym-gold) md:w-48" />
          <h1
            id="ym-names"
            className={cn("mt-2 min-h-[1.55em] text-(--ym-gold) [text-shadow:0_2px_14px_rgb(0_0_0/0.4)]", type.names)}
          >
            {names.first} <span className="mx-1 text-[0.82em]">{copy.joiner}</span> {names.second}
          </h1>
          <p className="mt-1 text-[1.02rem] leading-[1.95] text-(--ym-ivory)/95 md:text-[1.2rem]">
            {copy.message[0]}
            <br />
            {copy.message[1]}
          </p>
          <GoldDivider className="mx-auto mt-5 w-28 text-(--ym-gold-muted)" />
        </div>
      </div>

      {/* Countdown card resting on the foot of the arch. */}
      {countdown.enabled && (
        <div className="relative z-30 mx-auto -mt-16 w-[calc(100%-1.5rem)] max-w-[35rem] sm:-mt-20 md:w-[34.25rem] lg:w-[35rem]">
          <p className="absolute -top-3.5 left-1/2 z-10 inline-flex -translate-x-1/2 items-center gap-1.5 rounded-full border border-(--ym-gold)/60 bg-[linear-gradient(to_bottom,#f3e6c6,#e4cb93)] px-4 py-1 text-[0.78rem] font-bold whitespace-nowrap text-(--ym-ink) shadow-[0_3px_8px_-3px_rgb(0_0_0/0.35)] md:text-[0.82rem]">
            <span aria-hidden="true" className="text-[0.7rem] text-(--ym-ivory)">
              ✦
            </span>
            {copy.countdownLabel[invitation.status]}
            <span aria-hidden="true" className="text-[0.7rem] text-(--ym-ivory)">
              ✦
            </span>
          </p>
          <div className="relative rounded-[1.1rem] border border-(--ym-gold)/45 bg-[linear-gradient(to_bottom,#fcf9f2,var(--ym-ivory))] px-3 pt-6 pb-3.5 shadow-[0_16px_34px_-16px_rgb(32_37_28/0.5),inset_0_0_0_4px_#fcf9f2,inset_0_0_0_5px_rgb(214_180_106/0.25)] md:px-9 md:pt-7 md:pb-4">
            <CornerFiligree className="absolute top-1.5 left-1.5 w-7 text-(--ym-gold-muted)/60" />
            <CornerFiligree className="absolute top-1.5 right-1.5 w-7 -scale-x-100 text-(--ym-gold-muted)/60" />
            <CornerFiligree className="absolute bottom-1.5 left-1.5 w-7 -scale-y-100 text-(--ym-gold-muted)/60" />
            <CornerFiligree className="absolute right-1.5 bottom-1.5 w-7 -scale-100 text-(--ym-gold-muted)/60" />
            <div className="relative">
              <CountdownTimer
                target={target}
                labels={copy.countdown}
                passed={copy.countdownPassed[invitation.status]}
                locale={locale}
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
