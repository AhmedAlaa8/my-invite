#!/usr/bin/env node
/**
 * Cuts the photographic pieces of the Garden Arch template (the approved Yousef & Maryam
 * design) out of the owner's reference design (yousef-maryam-phone.png). Only artwork that cannot be drawn in HTML/CSS is taken:
 * the two garden/arcade sides of the hero, the venue photo and three gold floral corners.
 * All text, the central arch, the countdown, ornaments and panels are built as real elements.
 *
 *   node scripts/prepare-garden-arch-assets.mjs
 *
 * Floral corners are "keyed": their flat panel colour is turned into transparency, so they
 * sit on the CSS panels without a visible rectangle.
 * Source defaults to ../my_invite_website_assets/images; override with ASSETS_SOURCE.
 */
import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const sourceDir = path.resolve(
  process.env.ASSETS_SOURCE ?? path.join(root, "..", "my_invite_website_assets", "images"),
);
const source = path.join(sourceDir, "yousef-maryam-phone.png");
const outDir = path.join(root, "public", "images", "templates", "garden-arch");

/** Regions of the 1024×1536 reference. `key`: which panel colour to make transparent. */
const PIECES = [
  // Hero sides stop short of the baked-in arch and countdown card.
  { name: "garden-left", left: 0, top: 64, width: 236, height: 560 },
  { name: "garden-right", left: 788, top: 64, width: 236, height: 560 },
  { name: "venue", left: 119, top: 779, width: 434, height: 166, quality: 84 },
  { name: "floral-rsvp-start", left: 67, top: 987, width: 100, height: 90, key: "dark", sample: [90, 80] },
  { name: "floral-rsvp-end", left: 847, top: 1180, width: 109, height: 97, key: "dark", sample: [4, 4] },
  { name: "floral-venue", left: 858, top: 767, width: 60, height: 50, key: "light", sample: [3, 46] },
];

/** Median colour of a 5×5 patch: the flat panel colour behind the floral. */
function sampleBackground(data, width, [sx, sy]) {
  const channels = [[], [], []];
  for (let y = sy - 2; y <= sy + 2; y++) {
    for (let x = sx - 2; x <= sx + 2; x++) {
      const i = (Math.max(0, y) * width + Math.max(0, Math.min(width - 1, x))) * 3;
      for (let c = 0; c < 3; c++) channels[c].push(data[i + c]);
    }
  }
  return channels.map((v) => v.sort((a, b) => a - b)[Math.floor(v.length / 2)]);
}

/**
 * Inverse of compositing over a flat colour: for each pixel find the smallest alpha that
 * explains it as (foreground over background), then recover the foreground colour.
 */
function keyOut(data, width, height, mode, bg) {
  const out = Buffer.alloc(width * height * 4);
  for (let p = 0; p < width * height; p++) {
    let alpha = 0;
    for (let c = 0; c < 3; c++) {
      const v = data[p * 3 + c];
      const ratio = mode === "dark" ? (v - bg[c]) / (255 - bg[c]) : (bg[c] - v) / bg[c];
      alpha = Math.max(alpha, ratio);
    }
    // Ignore the panel's own faint texture and gradient.
    alpha = Math.min(1, Math.max(0, (alpha - 0.09) / 0.67));
    for (let c = 0; c < 3; c++) {
      const v = data[p * 3 + c];
      const fg = alpha > 0 ? bg[c] + (v - bg[c]) / Math.max(alpha, 0.2) : v;
      out[p * 4 + c] = Math.round(Math.min(255, Math.max(0, fg)));
    }
    out[p * 4 + 3] = Math.round(alpha * 255);
  }
  return out;
}

await fs.mkdir(outDir, { recursive: true });

for (const piece of PIECES) {
  const { name, left, top, width, height, key, sample, quality = 82 } = piece;
  const region = sharp(source).extract({ left, top, width, height });
  const file = path.join(outDir, `${name}.webp`);

  if (!key) {
    await region.webp({ quality }).toFile(file);
  } else {
    const { data } = await region.removeAlpha().raw().toBuffer({ resolveWithObject: true });
    const bg = sampleBackground(data, width, sample);
    const rgba = keyOut(data, width, height, key, bg);
    await sharp(rgba, { raw: { width, height, channels: 4 } })
      .webp({ quality: 90, alphaQuality: 90 })
      .toFile(file);
  }
  console.log(`Wrote ${path.relative(root, file)} (${width}×${height})`);
}

// Social preview: the top of the reference (nav, arch and names) at 1200×630.
const og = path.join(outDir, "og.jpg");
await sharp(source)
  .extract({ left: 0, top: 0, width: 1024, height: 538 })
  .resize(1200, 630)
  .jpeg({ quality: 82, mozjpeg: true })
  .toFile(og);
console.log(`Wrote ${path.relative(root, og)} (1200×630)`);
