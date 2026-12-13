#!/usr/bin/env node
/**
 * Cuts the floral artwork of the Soft Romantic template out of the studio's own blush & pearl
 * design (05_entry_pass_blush_pearl_florals.png). Only the beaded pearl blossoms are taken —
 * none of the card's text, monogram or QR. Everything else in the template (satin, card,
 * pearls, dividers, countdown, panels) is drawn in HTML/CSS/SVG.
 *
 *   node scripts/prepare-soft-romantic-assets.mjs
 *
 * Each piece gets a feathered alpha mask anchored on its outer corner, so it melts into the
 * blush satin instead of showing the card's paper as a rectangle.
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
const source = path.join(sourceDir, "05_entry_pass_blush_pearl_florals.png");
const outDir = path.join(root, "public", "images", "templates", "soft-romantic");

/**
 * Regions of the 702×1536 artwork. `anchor`: the corner the bouquet grows from; the mask is
 * an ellipse centred there, `rx`/`ry` as fractions of the piece, fully opaque up to `solid`.
 */
const PIECES = [
  // The large pearl blossom and its companion in the card's top corner (the monogram below is masked out).
  {
    name: "bouquet-corner",
    left: 33,
    top: 170,
    width: 600,
    height: 360,
    anchor: "top-left",
    rx: 0.98,
    ry: 0.9,
    solid: 0.62,
  },
  // The beaded sprig and half-blossom in the card's lower corner (the printed notes are masked out).
  {
    name: "sprig-corner",
    left: 430,
    top: 1190,
    width: 243,
    height: 212,
    anchor: "bottom-right",
    rx: 1.05,
    ry: 1.0,
    solid: 0.55,
  },
];

function maskSvg({ width, height, anchor, rx, ry, solid }) {
  const cx = anchor.endsWith("left") ? 0 : width;
  const cy = anchor.startsWith("top") ? 0 : height;
  return Buffer.from(
    `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}">
      <defs>
        <radialGradient id="g" gradientUnits="userSpaceOnUse" cx="${cx}" cy="${cy}" r="1"
          gradientTransform="translate(${cx} ${cy}) scale(${width * rx} ${height * ry}) translate(${-cx} ${-cy})">
          <stop offset="0" stop-color="#fff" stop-opacity="1"/>
          <stop offset="${solid}" stop-color="#fff" stop-opacity="1"/>
          <stop offset="1" stop-color="#fff" stop-opacity="0"/>
        </radialGradient>
      </defs>
      <rect width="100%" height="100%" fill="url(#g)"/>
    </svg>`,
  );
}

await fs.mkdir(outDir, { recursive: true });

for (const piece of PIECES) {
  const { name, left, top, width, height } = piece;
  const file = path.join(outDir, `${name}.webp`);
  await sharp(source)
    .extract({ left, top, width, height })
    .ensureAlpha()
    .composite([{ input: maskSvg(piece), blend: "dest-in" }])
    .webp({ quality: 88, alphaQuality: 90 })
    .toFile(file);
  console.log(`Wrote ${path.relative(root, file)} (${width}×${height})`);
}
