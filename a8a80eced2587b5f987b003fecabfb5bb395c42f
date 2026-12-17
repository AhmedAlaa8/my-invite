import qrcode from "qrcode-generator";

/** Modules of white border the QR spec requires around the code. */
const QUIET_ZONE = 4;

/**
 * Encode `value` as a standard QR code (byte mode, error correction M) and return it as one
 * SVG path of 1×1 module squares, already offset by the quiet zone.
 */
export function qrSvgPath(value: string): { size: number; path: string } {
  const qr = qrcode(0, "M");
  qr.addData(value, "Byte");
  qr.make();

  const count = qr.getModuleCount();
  let path = "";
  for (let row = 0; row < count; row++) {
    for (let col = 0; col < count; col++) {
      if (qr.isDark(row, col)) path += `M${col + QUIET_ZONE} ${row + QUIET_ZONE}h1v1h-1z`;
    }
  }
  return { size: count + QUIET_ZONE * 2, path };
}
