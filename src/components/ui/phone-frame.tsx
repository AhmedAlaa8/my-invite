import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/**
 * A realistic iPhone-class device: titanium frame, side buttons, Dynamic Island and a
 * 393×852 screen (the real CSS viewport of a modern iPhone). Everything scales with the
 * frame's width via container units, so it looks right at any size.
 */
export function PhoneFrame({
  children,
  className,
  island = true,
}: {
  children: ReactNode;
  className?: string;
  island?: boolean;
}) {
  return (
    <div className={cn("phone", className)}>
      {/* Hardware buttons (decorative). */}
      <span aria-hidden className="phone-button -start-[0.7cqi] top-[19%] h-[5%]" />
      <span aria-hidden className="phone-button -start-[0.7cqi] top-[27%] h-[9%]" />
      <span aria-hidden className="phone-button -start-[0.7cqi] top-[38%] h-[9%]" />
      <span aria-hidden className="phone-button -end-[0.7cqi] top-[30%] h-[14%]" />
      <div className="phone-body">
        <div className="phone-screen">
          {island && <span aria-hidden className="phone-island" />}
          {children}
        </div>
      </div>
    </div>
  );
}
