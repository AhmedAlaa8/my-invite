#!/usr/bin/env node
/**
 * Prepares the supplied design artwork for the web.
 *
 *   npm run assets            copy originals, build thumbnails + QR crops, write the manifest
 *   npm run verify:qr         only decode the QR codes and check their destinations
 *
 * Rules this script enforces:
 *  - Originals are copied byte-for-byte (never re-encoded, resized or recoloured).
 *  - Thumbnails are separate, smaller WebP files used only by gallery cards.
 *  - QR images are lossless crops of the original pixels — never regenerated.
 *  - A QR whose expected destination is known must decode to exactly that URL, or the run fails.
 *
 * Source folder defaults to ../my_invite_website_assets/images; override with ASSETS_SOURCE.
 */
import { createHash } from "node:crypto";
import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import jsQR from "jsqr";
import sharp from "sharp";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const sourceDir = path.resolve(
  process.env.ASSETS_SOURCE ?? path.join(root, "..", "my_invite_website_assets", "images"),
);
/** Live captures of template demos (scripts/capture-template-previews.mjs), not supplied artwork. */
const capturedDir = path.join(root, "src", "assets", "template-previews");
const publicDir = path.join(root, "public");
const manifestFile = path.join(root, "src", "data", "image-manifest.generated.ts");
const verifyOnly = process.argv.includes("--verify-only");

const THUMB_WIDTH = 720;

/** One entry per unique artwork. `duplicates` must be byte-identical to `file`. */
const SOURCES = [
  {
    slug: "ahmed-abeer",
    file: "16_invitation_ahmed_abeer_final_original_design.png",
    folder: "invitations",
    // The brief names .../Cartoon_v1/?games=1#rsvp, but the QR printed on this final
    // artwork encodes the site root. We keep the artwork untouched and describe it truthfully.
    expectedQr: "https://ahmedalaa8.github.io/Cartoon_v1",
  },
  {
    slug: "ahmed-abeer-luxury",
    file: "14_invitation_ahmed_abeer_luxury_qr.png",
    folder: "invitations",
    expectedQr: "https://ahmedalaa8.github.io/Cartoon_v1/?games=1#rsvp",
  },
  { slug: "mahmoud-sara", file: "03_invitation_burgundy_calligraphy.png", folder: "invitations" },
  { slug: "ahmed-sara", file: "07_invitation_arch_flowers_candles.png", folder: "invitations" },
  { slug: "omar-nada", file: "08_invitation_emerald_gold_lilies.png", folder: "invitations" },
  { slug: "yousef-maryam-wax-seal", file: "09_invitation_cream_wax_seal.png", folder: "invitations" },
  // The approved Yousef & Maryam website design: the default design's catalog artwork.
  { slug: "yousef-maryam", file: "yousef-maryam-phone.png", folder: "invitations", noQr: true },
  // Adam & Sarah exists whole only in the diptych (17): cut its left card at the white
  // divider — a lossless crop, never a redraw. (The earlier single file 18 cut off "Sarah".)
  {
    slug: "adam-sarah",
    file: "17_english_invitation_designs_diptych.png",
    panel: "left",
    folder: "invitations",
    noQr: true,
  },
  // Omar & Lina: the owner's newest emerald card. The earlier parchment version
  // (235314) is superseded and kept only as a record.
  {
    slug: "omar-lina",
    file: "Screenshot 2026-12-12 235832.png",
    superseded: ["Screenshot 2026-12-12 235314.png"],
    folder: "invitations",
    noQr: true,
  },
  { slug: "english-collection", file: "17_english_invitation_designs_diptych.png", folder: "invitations", noQr: true },
  // Template demos: screenshots of their live websites (never mock-ups). Soft Romantic is the
  // default design; Khaled & Layla previews the Garden Arch template without repeating the
  // approved Yousef & Maryam artwork.
  { slug: "rayan-lama", file: "rayan-lama.png", captured: true, folder: "invitations", noQr: true },
  { slug: "khaled-layla", file: "khaled-layla.png", captured: true, folder: "invitations", noQr: true },
  { slug: "amr-jana-pass", file: "01_invitation_beige_raised_florals.png", folder: "entry-passes" },
  { slug: "burgundy-monogram-pass", file: "04_invitation_burgundy_gold_frame.png", folder: "entry-passes" },
  { slug: "mohammed-jana-pass", file: "05_entry_pass_blush_pearl_florals.png", folder: "entry-passes" },
  { slug: "mohammed-rahaf-pass", file: "06_invitation_blush_arch_florals.png", folder: "entry-passes" },
  { slug: "ahmed-sara-pass", file: "11_entry_pass_botanical.png", folder: "entry-passes" },
  { slug: "ahmed-noura-pass", file: "13_entry_pass_arabic_variant.png", folder: "entry-passes" },
];

/**
 * Supplied images used by the site itself rather than as designs (handled by hand). None at
 * the moment: yousef-maryam-phone.png is now the default design's artwork, and the homepage
 * phone shows its screen-sized version (see HERO_PHONE_SCREEN in src/components/home/hero.tsx).
 */
const SITE_ASSETS = [];

const sha256 = (buf) => createHash("sha256").update(buf).digest("hex");

/**
 * Decode the QR in an image. jsQR is slow on large noisy artwork, so we scan a
 * downscaled copy first and map the location back to original pixels.
 */
async function decodeQr(file) {
  const meta = await sharp(file).metadata();
  for (const width of [900, 1200, meta.width]) {
    const scale = meta.width / Math.min(width, meta.width);
    const { data, info } = await sharp(file)
      .resize({ width: Math.min(width, meta.width) })
      .ensureAlpha()
      .raw()
      .toBuffer({ resolveWithObject: true });
    const result = jsQR(new Uint8ClampedArray(data), info.width, info.height, {
      inversionAttempts: "attemptBoth",
    });
    if (result) {
      const corners = Object.values(result.location)
        .filter((p) => p && typeof p.x === "number")
        .map((p) => ({ x: p.x * scale, y: p.y * scale }));
      return { data: result.data, corners, imageWidth: meta.width, imageHeight: meta.height };
    }
  }
  return null;
}

/** Bounding box of the QR plus a quiet zone, clamped to the image. */
function qrCropBox({ corners, imageWidth, imageHeight }) {
  const xs = corners.map((p) => p.x);
  const ys = corners.map((p) => p.y);
  const minX = Math.min(...xs);
  const maxX = Math.max(...xs);
  const minY = Math.min(...ys);
  const maxY = Math.max(...ys);
  const pad = Math.round((maxX - minX) * 0.12);
  const left = Math.max(0, Math.floor(minX - pad));
  const top = Math.max(0, Math.floor(minY - pad));
  const right = Math.min(imageWidth, Math.ceil(maxX + pad));
  const bottom = Math.min(imageHeight, Math.ceil(maxY + pad));
  return { left, top, width: right - left, height: bottom - top };
}

const OG = { width: 1200, height: 630, background: "#f4ede1" };

/** 1200×630 share image: the untouched artwork(s) scaled onto a soft ivory canvas. */
async function writeOgImage(files, outFile) {
  const gap = 36;
  const margin = 48;
  // Largest height at which every artwork fits side by side, never cropped.
  const ratios = await Promise.all(
    files.map(async (file) => {
      const m = await sharp(file).metadata();
      return m.width / m.height;
    }),
  );
  const maxRowWidth = OG.width - margin * 2 - gap * (files.length - 1);
  const artHeight = Math.floor(Math.min(OG.height - 70, maxRowWidth / ratios.reduce((a, b) => a + b, 0)));
  const layers = [];
  const widths = [];
  for (const file of files) {
    const buf = await sharp(file).resize({ height: artHeight }).png().toBuffer();
    const { width } = await sharp(buf).metadata();
    layers.push(buf);
    widths.push(width);
  }
  const total = widths.reduce((a, b) => a + b, 0) + gap * (files.length - 1);
  let left = Math.round((OG.width - total) / 2);
  const composite = layers.map((input, i) => {
    const layer = { input, left, top: Math.round((OG.height - artHeight) / 2) };
    left += widths[i] + gap;
    return layer;
  });
  await sharp({ create: { width: OG.width, height: OG.height, channels: 3, background: OG.background } })
    .composite(composite)
    .jpeg({ quality: 82, mozjpeg: true })
    .toFile(outFile);
}

/**
 * One card of a side-by-side diptych, cut at the near-white divider column(s), with a small
 * margin so no divider pixels remain. Returns a lossless PNG of the original pixels.
 */
async function diptychPanel(file, side) {
  const { data, info } = await sharp(file).removeAlpha().raw().toBuffer({ resolveWithObject: true });
  const { width, height } = info;
  const divider = [];
  for (let x = Math.floor(width * 0.3); x < Math.ceil(width * 0.7); x++) {
    let white = 0;
    for (let y = 0; y < height; y++) {
      const i = (y * width + x) * 3;
      if (data[i] > 235 && data[i + 1] > 235 && data[i + 2] > 235) white++;
    }
    if (white / height > 0.97) divider.push(x);
  }
  if (!divider.length) throw new Error(`No divider found in ${path.basename(file)}`);
  const [start, end] = [divider[0], divider.at(-1)];
  const region =
    side === "left"
      ? { left: 0, top: 0, width: start - 2, height }
      : { left: end + 3, top: 0, width: width - end - 3, height };
  const buffer = await sharp(file).extract(region).png({ compressionLevel: 9 }).toBuffer();
  return { buffer, note: `${side} panel of ${path.basename(file)} (divider at x=${start}–${end})` };
}

async function blurDataUrl(file) {
  const buf = await sharp(file).resize({ width: 16 }).webp({ quality: 40 }).toBuffer();
  return `data:image/webp;base64,${buf.toString("base64")}`;
}

async function main() {
  await fs.access(sourceDir).catch(() => {
    throw new Error(`Asset source folder not found: ${sourceDir} (set ASSETS_SOURCE)`);
  });

  const supplied = (await fs.readdir(sourceDir)).filter((f) => /\.(png|jpe?g|webp)$/i.test(f));
  const accounted = new Set([
    ...SOURCES.flatMap((s) => [s.file, ...(s.duplicates ?? []), ...(s.superseded ?? [])]),
    ...SITE_ASSETS,
  ]);
  const unaccounted = supplied.filter((f) => !accounted.has(f));
  if (unaccounted.length) {
    throw new Error(`Supplied images not mapped to a design: ${unaccounted.join(", ")}`);
  }

  // Start from clean output folders so renamed or removed artwork leaves nothing behind.
  if (!verifyOnly) {
    for (const dir of ["invitations", "entry-passes", "thumbnails", "og", "qr"]) {
      await fs.rm(path.join(publicDir, "images", dir), { recursive: true, force: true });
    }
  }

  const manifest = {};
  const report = [];
  let failed = false;

  for (const source of SOURCES) {
    const file = path.join(source.captured ? capturedDir : sourceDir, source.file);
    let original;
    if (source.panel) {
      const panel = await diptychPanel(file, source.panel);
      original = panel.buffer;
      report.push(`✂ ${source.slug}: ${panel.note}`);
    } else {
      original = await fs.readFile(file);
    }

    for (const dup of source.duplicates ?? []) {
      const same = sha256(await fs.readFile(path.join(sourceDir, dup))) === sha256(original);
      if (!same) {
        failed = true;
        report.push(`✗ ${dup} was expected to be identical to ${source.file} but differs`);
      } else {
        report.push(`= ${dup} is byte-identical to ${source.file} (served once as ${source.slug})`);
      }
    }

    const qr = source.noQr ? null : await decodeQr(file);
    if (source.expectedQr) {
      if (qr?.data !== source.expectedQr) {
        failed = true;
        report.push(
          `✗ ${source.slug}: QR decodes to ${JSON.stringify(qr?.data ?? null)}, expected ${source.expectedQr}`,
        );
      } else {
        report.push(`✓ ${source.slug}: QR verified → ${qr.data}`);
      }
    } else if (!source.noQr) {
      report.push(
        qr
          ? `• ${source.slug}: QR decodes to ${qr.data} (not customer-confirmed — treated as decorative)`
          : `• ${source.slug}: QR not decodable (decorative sample)`,
      );
    }

    if (verifyOnly) continue;

    const meta = await sharp(original).metadata();
    // Content-hashed names: changed artwork always gets a new URL, so no cache can serve the old one.
    const v = sha256(original).slice(0, 8);
    const originalRel = `/images/${source.folder}/${source.slug}.${v}.png`;
    await fs.mkdir(path.join(publicDir, "images", source.folder), { recursive: true });
    await fs.writeFile(path.join(publicDir, originalRel), original);

    const thumbRel = `/images/thumbnails/${source.slug}.${v}.webp`;
    await fs.mkdir(path.join(publicDir, "images", "thumbnails"), { recursive: true });
    const thumb = await sharp(original)
      .resize({ width: THUMB_WIDTH, withoutEnlargement: true })
      .webp({ quality: 80 })
      .toFile(path.join(publicDir, thumbRel));

    const ogRel = `/images/og/${source.slug}.${v}.jpg`;
    await fs.mkdir(path.join(publicDir, "images", "og"), { recursive: true });
    await writeOgImage([original], path.join(publicDir, ogRel));

    const entry = {
      original: { src: originalRel, width: meta.width, height: meta.height },
      thumbnail: { src: thumbRel, width: thumb.width, height: thumb.height },
      og: { src: ogRel, width: OG.width, height: OG.height },
      blurDataURL: await blurDataUrl(original),
      sha256: sha256(original),
    };

    // Only a verified QR gets a scannable crop; decorative sample QRs stay inside the artwork.
    if (qr && source.expectedQr && qr.data === source.expectedQr) {
      const box = qrCropBox(qr);
      const qrRel = `/images/qr/${source.slug}.${v}.png`;
      await fs.mkdir(path.join(publicDir, "images", "qr"), { recursive: true });
      await sharp(original).extract(box).png({ compressionLevel: 9 }).toFile(path.join(publicDir, qrRel));
      // Re-decode the crop so we never ship a crop that does not scan.
      const check = await decodeQr(path.join(publicDir, qrRel));
      if (check?.data !== source.expectedQr) {
        failed = true;
        report.push(`✗ ${source.slug}: cropped QR does not decode back to the expected URL`);
      }
      entry.qr = { src: qrRel, width: box.width, height: box.height, decoded: qr.data };
    }

    manifest[source.slug] = entry;
  }

  console.log(report.join("\n"));
  if (failed) {
    console.error("\nAsset verification failed.");
    process.exit(1);
  }
  if (verifyOnly) return;

  // Site-wide share image: three signature designs side by side.
  const siteOg = ["ahmed-abeer", "omar-nada", "adam-sarah"].map((slug) =>
    path.join(publicDir, manifest[slug].original.src),
  );
  await writeOgImage(siteOg, path.join(publicDir, "images", "og", "site.jpg"));

  const body = `// Generated by scripts/prepare-assets.mjs — do not edit by hand.
// Re-run \`npm run assets\` after changing the supplied artwork.

export interface ManifestImage {
  src: string;
  width: number;
  height: number;
}

export interface ManifestEntry {
  original: ManifestImage;
  thumbnail: ManifestImage;
  og: ManifestImage;
  blurDataURL: string;
  sha256: string;
  qr?: ManifestImage & { decoded: string };
}

export const imageManifest: Record<string, ManifestEntry> = ${JSON.stringify(manifest, null, 2)};
`;
  await fs.mkdir(path.dirname(manifestFile), { recursive: true });
  await fs.writeFile(manifestFile, body);
  console.log(`\nWrote ${path.relative(root, manifestFile)} (${Object.keys(manifest).length} designs)`);
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
