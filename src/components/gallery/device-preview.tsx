"use client";

import { Monitor, Play, Smartphone, Tablet } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { PhoneFrame } from "@/components/ui/phone-frame";
import { format } from "@/i18n/config";
import { cn } from "@/lib/utils";

type Device = "mobile" | "tablet" | "desktop";

/** Real CSS viewports: iPhone 15/16 (393×852), iPad Air (820×1180), a laptop (1280×800). */
const DEVICES: Record<Device, { width: number; height: number; icon: typeof Monitor }> = {
  mobile: { width: 393, height: 852, icon: Smartphone },
  tablet: { width: 820, height: 1180, icon: Tablet },
  desktop: { width: 1280, height: 800, icon: Monitor },
};

/** Height of the iPhone status bar area (CSS px) above the page content. */
const STATUS_BAR = 54;

/** Share of the phone frame's width taken by the screen (see .phone-body padding). */
const PHONE_SCREEN_RATIO = 1 - 2 * 0.034;

/**
 * Renders the real demo website in an iframe at true device viewports. The phone is shown
 * at real size (393 CSS px wide) whenever there is room, so it is the actual mobile layout —
 * not a shrunken desktop page. The preview loads only when asked, to keep this page light.
 */
export function DevicePreview({
  src,
  title,
  labels,
}: {
  src: string;
  title: string;
  labels: { desktop: string; tablet: string; mobile: string; load: string; frameTitle: string };
}) {
  const [device, setDevice] = useState<Device>("mobile");
  const [loaded, setLoaded] = useState(false);
  const [available, setAvailable] = useState(0);
  const stage = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = stage.current;
    if (!el) return;
    const observer = new ResizeObserver(([entry]) => setAvailable(entry.contentRect.width));
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const spec = DEVICES[device];
  const frameTitle = format(labels.frameTitle, { title, device: labels[device] });

  /** The live page, scaled from its real viewport. `top` reserves room for a status bar. */
  const frame = (scale: number, top = 0) =>
    loaded && scale > 0 ? (
      <iframe
        key={device}
        src={src}
        title={frameTitle}
        width={spec.width}
        height={spec.height - top}
        loading="lazy"
        style={{ top: top * scale, transform: `scale(${scale})`, transformOrigin: "top left" }}
        className="absolute left-0 block border-0 bg-white"
      />
    ) : (
      <div className="absolute inset-0 flex items-center justify-center bg-[radial-gradient(circle_at_50%_30%,#2a211a,#0d0a08)] p-6">
        <button
          type="button"
          onClick={() => setLoaded(true)}
          className="inline-flex h-12 items-center gap-2 rounded-full bg-gold px-6 font-medium text-bg shadow-glow hover:brightness-110"
        >
          <Play aria-hidden className="size-4" />
          {labels.load}
        </button>
      </div>
    );

  let device$: React.ReactNode = null;
  if (available > 0) {
    if (device === "mobile") {
      const phoneWidth = Math.min(available, spec.width / PHONE_SCREEN_RATIO);
      const scale = (phoneWidth * PHONE_SCREEN_RATIO) / spec.width;
      device$ = (
        <div style={{ width: phoneWidth }}>
          <PhoneFrame>
            {/* Like mobile Safari, the page starts below the status bar and Dynamic Island. */}
            {loaded && (
              <div
                aria-hidden
                className="absolute inset-x-0 top-0 flex items-start justify-between bg-white px-[8cqi] pt-[3.6cqi] text-[3.8cqi] font-semibold text-black"
                style={{ height: STATUS_BAR * scale }}
                dir="ltr"
              >
                <span>9:41</span>
                <span>●●●</span>
              </div>
            )}
            {frame(scale, STATUS_BAR)}
          </PhoneFrame>
        </div>
      );
    } else if (device === "tablet") {
      const bezel = 16;
      const width = Math.min(available, spec.width + bezel * 2);
      const scale = (width - bezel * 2) / spec.width;
      device$ = (
        <div
          className="mx-auto rounded-[2.2rem] bg-[linear-gradient(140deg,#4a4540,#1b1816_40%,#34302c)] shadow-lift"
          style={{ width, padding: bezel }}
        >
          <div className="relative overflow-hidden rounded-[1.3rem] bg-black" style={{ height: spec.height * scale }}>
            {frame(scale)}
          </div>
        </div>
      );
    } else {
      const bar = 38;
      const width = Math.min(available, spec.width);
      const scale = width / spec.width;
      device$ = (
        <div className="mx-auto overflow-hidden rounded-xl bg-[#1c1815] shadow-lift ring-1 ring-line" style={{ width }}>
          <div className="flex items-center gap-2 px-4" style={{ height: bar }} dir="ltr">
            <span className="size-3 rounded-full bg-[#ff5f57]" />
            <span className="size-3 rounded-full bg-[#febc2e]" />
            <span className="size-3 rounded-full bg-[#28c840]" />
            <span className="mx-auto h-6 w-1/2 truncate rounded-md bg-black/40 px-3 text-center text-xs leading-6 text-[#d6c7b1]">
              myinvite · {title}
            </span>
          </div>
          <div className="relative" style={{ height: spec.height * scale }}>
            {frame(scale)}
          </div>
        </div>
      );
    }
  }

  return (
    <div>
      <div className="flex flex-wrap items-center justify-center gap-2" role="group" aria-label={title}>
        {(Object.keys(DEVICES) as Device[]).map((key) => {
          const Icon = DEVICES[key].icon;
          return (
            <button
              key={key}
              type="button"
              aria-pressed={device === key}
              onClick={() => setDevice(key)}
              className={cn(
                "inline-flex h-10 items-center gap-2 rounded-full px-4 text-sm font-medium transition-colors",
                device === key ? "bg-gold text-bg" : "bg-surface text-ink ring-1 ring-line hover:ring-gold/50",
              )}
            >
              <Icon aria-hidden className="size-4" />
              {labels[key]}
            </button>
          );
        })}
      </div>
      <div ref={stage} className="mt-8 flex min-h-[30rem] justify-center">
        {device$}
      </div>
    </div>
  );
}
