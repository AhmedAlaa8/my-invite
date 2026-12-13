#!/usr/bin/env node
/**
 * Lighthouse audit of the production build.
 *   npm run build && npm run start -- -p 3220     (in another terminal)
 *   npm run lighthouse                            mobile profile (default)
 *   npm run lighthouse -- --desktop               desktop profile
 * Uses installed Chrome (set CHROME_PATH to override). Writes reports/lighthouse/*.json.
 */
import fs from "node:fs";
import path from "node:path";
import * as chromeLauncher from "chrome-launcher";
import lighthouse from "lighthouse";
import desktopConfig from "lighthouse/core/config/desktop-config.js";

const base = process.argv.find((a) => a.startsWith("http")) ?? "http://localhost:3220";
const desktop = process.argv.includes("--desktop");
const chromePath =
  process.env.CHROME_PATH ??
  [
    "C:/Program Files/Google/Chrome/Application/chrome.exe",
    "/usr/bin/google-chrome",
    "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  ].find((p) => fs.existsSync(p));

const pages = [
  "/ar",
  "/en",
  "/ar/designs",
  "/en/designs/ahmed-abeer",
  "/ar/demo/yousef-maryam",
  "/en/demo/yousef-maryam",
  "/ar/invitations/rayan-lama",
  "/en/invitations/rayan-lama",
  "/en/invitations/omar-lina",
  "/ar/passes/burgundy-monogram-pass",
  "/en/designs",
];

const outDir = path.resolve("reports/lighthouse");
fs.mkdirSync(outDir, { recursive: true });

const chrome = await chromeLauncher.launch({ chromePath, chromeFlags: ["--headless=new", "--no-sandbox"] });
const rows = [];
try {
  for (const page of pages) {
    const result = await lighthouse(
      base + page,
      { port: chrome.port, output: "json", logLevel: "error" },
      desktop ? desktopConfig : undefined,
    );
    const lhr = result.lhr;
    fs.writeFileSync(
      path.join(outDir, `${desktop ? "desktop" : "mobile"}${page.replace(/\//g, "_")}.json`),
      result.report,
    );
    const score = (k) => Math.round((lhr.categories[k].score ?? 0) * 100);
    const audit = (k) => lhr.audits[k].displayValue;
    rows.push({
      page,
      perf: score("performance"),
      a11y: score("accessibility"),
      bp: score("best-practices"),
      seo: score("seo"),
      LCP: audit("largest-contentful-paint"),
      CLS: audit("cumulative-layout-shift"),
      TBT: audit("total-blocking-time"),
    });
  }
} finally {
  await chrome.kill();
}
console.log(`Lighthouse (${desktop ? "desktop" : "mobile"}) — ${base}`);
console.table(rows);
