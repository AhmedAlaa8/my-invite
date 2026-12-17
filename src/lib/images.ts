import { imageManifest } from "@/data/image-manifest.generated";
import { withBasePath } from "@/lib/base-path";
import type { DesignImages } from "@/types";

/** Image set for a design, read from the generated manifest (fails loudly if missing). */
export function designImages(slug: string): DesignImages {
  const entry = imageManifest[slug];
  if (!entry) {
    throw new Error(`No artwork in the image manifest for "${slug}". Run \`npm run assets\`.`);
  }
  return {
    original: { ...entry.original, src: withBasePath(entry.original.src), blurDataURL: entry.blurDataURL },
    thumbnail: { ...entry.thumbnail, src: withBasePath(entry.thumbnail.src), blurDataURL: entry.blurDataURL },
    og: { ...entry.og, src: withBasePath(entry.og.src) },
    qr: entry.qr ? { src: withBasePath(entry.qr.src), width: entry.qr.width, height: entry.qr.height } : undefined,
  };
}

/** The destination decoded from a design's printed QR, if it was verified by the asset pipeline. */
export function decodedQrDestination(slug: string): string | undefined {
  return imageManifest[slug]?.qr?.decoded;
}

/** Card/OG sizes passed to next/image so the browser picks a sensible candidate. */
export const imageSizes = {
  card: "(min-width: 1280px) 22rem, (min-width: 1024px) 30vw, (min-width: 640px) 45vw, 92vw",
  featureLarge: "(min-width: 1024px) 40vw, 92vw",
  detail: "(min-width: 1024px) 34rem, 92vw",
  hero: "(min-width: 1024px) 22rem, 70vw",
} as const;
