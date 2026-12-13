import { qrSvgPath } from "@/lib/qr";
import { cn } from "@/lib/utils";

/** A real, scannable QR code rendered on the server as SVG (black on white, crisp at any size). */
export function QrCode({ value, label, className }: { value: string; label: string; className?: string }) {
  const { size, path } = qrSvgPath(value);
  return (
    <svg
      role="img"
      aria-label={label}
      viewBox={`0 0 ${size} ${size}`}
      shapeRendering="crispEdges"
      className={cn("block", className)}
    >
      <rect width={size} height={size} fill="#fff" />
      <path d={path} fill="#000" />
    </svg>
  );
}
