#!/usr/bin/env node
/**
 * Captures the homepage phone's screen from a live invitation website (real 393×852 iPhone
 * viewport at 2× density) and saves it as public/images/hero/phone-screen.webp.
 *   npm run build && npm run start -- -p 3230   (in another terminal)
 *   node scripts/capture-phone-screen.mjs [url]
 * The phone currently shows the owner's design; run this only to replace it with a live capture,
 * then update HERO_PHONE_SCREEN in src/components/home/hero.tsx (size and background).
 */
import path from "node:path";
import { fileURLToPath } from "node:url";
import { chromium } from "@playwright/test";
import sharp from "sharp";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const url = process.argv[2] ?? "http://localhost:3230/ar/invitations/yousef-maryam";
// Saved as phone-screen.capture.webp; to use it, rename it with a content hash (so no cache
// serves the old image) and point HERO_PHONE_SCREEN at it.
const out = path.join(root, "public", "images", "hero", "phone-screen.capture.webp");

const browser = await chromium.launch({ channel: process.env.PW_CHANNEL ?? "chrome" });
const page = await browser.newPage({ viewport: { width: 393, height: 852 }, deviceScaleFactor: 2 });
await page.goto(url, { waitUntil: "networkidle" });
await page.waitForTimeout(800);
const png = await page.screenshot();
await browser.close();
const info = await sharp(png).webp({ quality: 82 }).toFile(out);
console.log(`Wrote ${path.relative(root, out)} (${info.width}×${info.height}) from ${url}`);
