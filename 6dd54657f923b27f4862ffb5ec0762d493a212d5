import {
  CalendarCheck,
  Clock,
  ListChecks,
  MapPin,
  PenTool,
  QrCode,
  Smartphone,
  Timer,
  UserRound,
  Users,
  type LucideIcon,
} from "lucide-react";
import type { DesignFeature } from "@/types";

const ICONS: Record<DesignFeature, LucideIcon> = {
  "qr-code": QrCode,
  rsvp: CalendarCheck,
  countdown: Timer,
  "venue-map": MapPin,
  "guest-name": UserRound,
  "event-schedule": Clock,
  "parents-names": Users,
  "guest-instructions": ListChecks,
  calligraphy: PenTool,
  "mobile-first": Smartphone,
};

export function FeatureList({
  features,
  labels,
}: {
  features: DesignFeature[];
  labels: Record<DesignFeature, string>;
}) {
  return (
    <ul className="flex flex-wrap gap-2">
      {features.map((feature) => {
        const Icon = ICONS[feature];
        return (
          <li
            key={feature}
            className="inline-flex items-center gap-2 rounded-full bg-surface px-3.5 py-2 text-sm text-ink ring-1 ring-line"
          >
            <Icon aria-hidden className="size-4 text-gold" />
            {labels[feature]}
          </li>
        );
      })}
    </ul>
  );
}
