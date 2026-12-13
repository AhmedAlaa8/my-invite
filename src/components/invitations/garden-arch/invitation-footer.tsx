import { cn } from "@/lib/utils";
import { GoldDivider, LATTICE_BACKGROUND } from "./ornaments";
import { typography, type GardenArchView } from "./view";

/** Lattice shows at the sides and fades out behind the names. */
const LATTICE_MASK = "linear-gradient(to right, #000 0%, transparent 32%, transparent 68%, #000 100%)";

/** Deep green footer whose top edge dips in a gentle curve, with a gold rule along it. */
export function InvitationFooter({ view }: { view: GardenArchView }) {
  const { names, copy, locale } = view;

  return (
    <footer className="relative">
      <GoldDivider className="mx-auto w-48 text-(--ym-gold-muted) md:w-56" />
      <svg
        viewBox="0 0 1024 48"
        preserveAspectRatio="none"
        aria-hidden="true"
        className="mt-2 block h-8 w-full sm:h-11 lg:h-14"
      >
        <path d="M0 2C210 2 300 40 512 40C724 40 814 2 1024 2V48H0Z" fill="var(--ym-forest)" />
        <path
          d="M0 9C210 9 300 46 512 46C724 46 814 9 1024 9"
          fill="none"
          stroke="var(--ym-gold-muted)"
          strokeWidth="1.5"
        />
      </svg>
      <div className="relative -mt-px bg-(--ym-forest) px-4 pt-3 pb-8 text-center md:pb-10">
        <div
          aria-hidden="true"
          className="absolute inset-0 opacity-[0.16]"
          style={{ backgroundImage: LATTICE_BACKGROUND, maskImage: LATTICE_MASK, WebkitMaskImage: LATTICE_MASK }}
        />
        <p className={cn("relative leading-normal text-(--ym-gold)", typography[locale].footerNames)}>
          {names.first} <span className="font-sans text-[0.8em]">&amp;</span> {names.second}
        </p>
        <GoldDivider className="relative mx-auto mt-1 w-48 text-(--ym-gold) md:w-56" />
        <p className="relative mt-3 text-[0.9rem] text-(--ym-ivory)/90">{copy.footerThanks}</p>
      </div>
    </footer>
  );
}
