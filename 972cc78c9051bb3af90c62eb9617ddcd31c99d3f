#!/usr/bin/env node
/**
 * Captures the catalog artwork of template demos from their live invitation websites: the
 * top of each page at a phone-sized 512×768 viewport and 2× density (1024×1536, the 2:3 shape
 * of the other catalog artwork). These are screenshots of the real, working page — never a
 * mock-up — and `npm run assets` turns them into originals, thumbnails and share images.
 *
 *   npm run dev   (or npm run build && npm run start, in another terminal)
 *   node scripts/capture-template-previews.mjs [baseUrl]
 *
 * Re-run after changing a template's design, then run `npm run assets`.
 */
import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { chromium } from "@playwright/test";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const base = process.argv[2] ?? "http://localhost:3000";
const outDir = path.join(root, "src", "assets", "template-previews");

/** Template demos with catalog artwork: the Soft Romantic default and the Garden Arch template demo. */
const DEMOS = ["rayan-lama", "khaled-layla"];

await fs.mkdir(outDir, { recursive: true });
const browser = await chromium.launch({ channel: process.env.PW_CHANNEL ?? "chrome" });
const page = await browser.newPage({ viewport: { width: 512, height: 768 }, deviceScaleFactor: 2 });
// Freeze motion so the capture is the resting design.
await page.emulateMedia({ reducedMotion: "reduce" });
// Hide the dev-mode indicator when capturing from `npm run dev`.
await page.addInitScript(() => {
  document.addEventListener("DOMContentLoaded", () => {
    const style = document.createElement("style");
    style.textContent = "nextjs-portal { display: none !important; }";
    document.head.append(style);
  });
});

for (const slug of DEMOS) {
  const url = `${base}/ar/invitations/${slug}`;
  await page.goto(url, { waitUntil: "networkidle" });
  await page.evaluate(() => document.fonts.ready);
  // Let the countdown tick in so the tiles show numbers, not placeholders.
  await page.waitForTimeout(1500);
  const file = path.join(outDir, `${slug}.png`);
  await page.screenshot({ path: file });
  console.log(`Wrote ${path.relative(root, file)} from ${url}`);
}
await browser.close();
