import { ArrowLeft, ArrowRight, type LucideProps } from "lucide-react";
import { cn } from "@/lib/utils";

/** An arrow pointing "forward" in the reading direction (flips in RTL). */
export function ForwardArrow({ className, ...props }: LucideProps) {
  return <ArrowRight aria-hidden className={cn("size-4 shrink-0 rtl:-scale-x-100", className)} {...props} />;
}

/** An arrow pointing "back" in the reading direction (flips in RTL). */
export function BackArrow({ className, ...props }: LucideProps) {
  return <ArrowLeft aria-hidden className={cn("size-4 shrink-0 rtl:-scale-x-100", className)} {...props} />;
}

/** The Daawati (دعوتي) mark: an arch (the invitation) with a small diamond (the ornament). */
export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" aria-hidden className={cn("size-8", className)}>
      <rect x="1" y="1" width="30" height="30" rx="9" fill="#211A17" />
      <path d="M10 24V14.5a6 6 0 0 1 12 0V24" fill="none" stroke="#C6A36A" strokeWidth="1.6" strokeLinecap="round" />
      <path d="M16 15.2l2 2-2 2-2-2z" fill="#C6A36A" />
      <path d="M8 24h16" stroke="#C6A36A" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}
