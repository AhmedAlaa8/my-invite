import { CalendarCheck, QrCode, Smartphone, Users, type LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";
import type { GardenArchFeatureIcon } from "@/types/garden-arch";
import type { GardenArchView } from "./view";

const ICONS: Record<GardenArchFeatureIcon, LucideIcon> = {
  calendar: CalendarCheck,
  users: Users,
  qr: QrCode,
  smartphone: Smartphone,
};

/**
 * Thin gold rules between items: a 2×2 grid with a centred cross on narrow phones,
 * one row split by three vertical rules from 480px.
 */
const RULES = [
  "border-e border-b min-[480px]:border-b-0",
  "border-b min-[480px]:border-e min-[480px]:border-b-0",
  "border-e",
  "",
];

/** What the invitation includes: four gold line icons split by thin rules. */
export function FeaturesSection({ view }: { view: GardenArchView }) {
  const { copy } = view;
  return (
    <section aria-label={copy.featuresLabel} className="px-4 pt-2 pb-10 md:pt-4 md:pb-14">
      <ul className="mx-auto grid max-w-[50rem] grid-cols-2 min-[480px]:grid-cols-4">
        {copy.features.map(({ icon, label }, index) => {
          const Icon = ICONS[icon];
          return (
            <li
              key={icon}
              className={cn(
                "flex flex-col items-center justify-center gap-3 border-(--ym-gold)/50 px-2 py-4 text-center min-[480px]:py-1",
                RULES[index],
              )}
            >
              <Icon className="size-8 text-(--ym-gold-muted)" strokeWidth={1.4} aria-hidden="true" />
              <span className="text-[0.82rem] leading-snug font-bold text-(--ym-forest) md:text-[0.95rem]">
                {label}
              </span>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
