# Daawati · دعوتي

A **portfolio** of premium digital wedding invitations and personal entry passes — a bilingual (Arabic RTL / English LTR) gallery where every invitation opens as a complete wedding website, drawn in the visual language of its own card. There is deliberately **no commerce**: no request, inquiry or checkout flow.

Built with **Next.js 16 (App Router)**, React 19, TypeScript (strict), Tailwind CSS 4 and Lucide icons. The site is a **static export** deployed to GitHub Pages at <https://ahmedalaa8.github.io/my-invite/> — there is no server, API route or database (see "Deployment").

---

## Quick start

```bash
npm install          # Node ≥ 20.9 (tested on 20.14). See "Environment notes".
cp .env.example .env.local   # optional — see "Environment variables"
npm run dev          # http://localhost:3000/my-invite/ar
```

| Command              | What it does                                                                                    |
| -------------------- | ----------------------------------------------------------------------------------------------- |
| `npm run dev`        | Development server                                                                              |
| `npm run build`      | Static export into `out/` (served under the `/my-invite` base path)                             |
| `npm run lint`       | ESLint (Next core-web-vitals + TypeScript rules)                                                |
| `npm run typecheck`  | Generate route types, then `tsc --noEmit`                                                       |
| `npm run test`       | Vitest unit + component tests (131 tests)                                                       |
| `npm run test:e2e`   | Playwright end-to-end tests against the production build (run `npm run build` first)            |
| `npm run format`     | Prettier (with the Tailwind class-sorting plugin)                                               |
| `npm run assets`     | Re-process the supplied artwork (see "Artwork pipeline")                                        |
| `npm run verify:qr`  | Decode every QR in the supplied artwork and check expected destinations                         |
| `npm run lighthouse` | Lighthouse audit of 8 key pages against `npm run start -- -p 3220` (`-- --desktop` for desktop) |

---

## What's in it

| Route                          | Page                                                                                                                                                                          |
| ------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `/ar`, `/en`                   | Homepage — realistic-phone hero, collection marquee, signature showcases, the invitation experience, the two products, features, English collection, about                    |
| `/{locale}/designs`            | Gallery — filter chips (product, language, colour), bilingual search, Featured/Newest sort; state is shareable via `?filter=&q=&sort=`                                        |
| `/{locale}/designs/{slug}`     | Design details — large artwork, palette, features, live preview in a true-size 393×852 phone, an 820×1180 tablet or a 1280×800 browser, related designs                       |
| `/{locale}/invitations/{slug}` | Full invitation website: the **Garden Arch** template (default — `yousef-maryam`, `khaled-layla`; Arabic RTL and English LTR), or a classic site themed from a card's artwork |
| `/{locale}/demo/yousef-maryam` | Former demo-only address of the approved design — permanent redirect (308) to `/{locale}/invitations/yousef-maryam`                                                           |
| `/{locale}/passes`             | Entry-pass gallery                                                                                                                                                            |
| `/{locale}/passes/{slug}`      | Personal entry-pass demo with a labelled scanning walkthrough                                                                                                                 |
| `/sitemap.xml`, `/robots.txt`  | Metadata routes with hreflang alternates                                                                                                                                      |

Arabic is the default language. The site root (`public/index.html`) opens `/ar/`, or `/en/` when the visitor chose English with the language switcher (a `locale` cookie). URLs without a locale (e.g. `/designs/ahmed-abeer`) and old links to published invitations are redirected in the browser by the 404 page (`src/app/global-not-found.tsx`).

### Default design: Garden Arch (Yousef & Maryam)

The approved Yousef & Maryam design is the **primary default invitation template**: first in the gallery and on the homepage, the "Sample invitation" link, and the starting point for new invitations.

- Template: `src/components/invitations/garden-arch/` — sections, ornaments, per-language typography (`view.ts`) and all wording in Arabic and English (`copy.ts`). Only the navbar, countdown and RSVP form are client components.
- Configs: `src/data/garden-arch-invitations.ts` — one object per couple (names per language, date, time, time zone, venue, map, countdown and RSVP switches, languages, status). No couple data lives in components.
- New invitations: `createInvitation()` in `src/data/templates.ts` fills the template defaults (`DEFAULT_TEMPLATE_ID = "garden-arch"`; sample status, `["ar", "en"]`, countdown and RSVP on). `khaled-layla` is an example built this way.
- RSVPs on this template are kept on the visitor's device (sample mode); a test stops a `confirmed` invitation enabling RSVP until delivery is wired.
- The former default, the **Wax Seal** card, is kept as an optional classic design at `yousef-maryam-wax-seal`.

### Catalog (16 designs from 17 supplied files)

| Slug                                                                                                                          | Type                                  | Lang  | Data                                     |
| ----------------------------------------------------------------------------------------------------------------------------- | ------------------------------------- | ----- | ---------------------------------------- |
| `yousef-maryam` ★ default                                                                                                     | Invitation (Garden Arch website)      | ar+en | Sample                                   |
| `ahmed-abeer` ★ featured                                                                                                      | Invitation                            | ar    | **Confirmed** (real customer)            |
| `ahmed-abeer-luxury`                                                                                                          | Invitation                            | ar    | Confirmed (same couple, RSVP-QR edition) |
| `adam-sarah`, `omar-lina`                                                                                                     | Invitation                            | en    | Sample ("To Be Announced")               |
| `english-collection`                                                                                                          | Collection (diptych of the two above) | en    | —                                        |
| `mahmoud-sara`, `ahmed-sara`, `omar-nada`, `yousef-maryam-wax-seal`                                                           | Invitation                            | ar    | Sample                                   |
| `amr-jana-pass`, `burgundy-monogram-pass`, `mohammed-jana-pass`, `mohammed-rahaf-pass`, `ahmed-sara-pass`, `ahmed-noura-pass` | Entry pass                            | ar    | Sample                                   |

Files `10_…_with_exact_qr.png` and `16_…_final_original_design.png` are byte-identical (verified by hash), so they are served once as `ahmed-abeer`. A unit test asserts that every supplied file is used.

---

## Visual design

- **Portfolio site:** deep navy (`--color-bg: #0a1020`) with near-black header, hero and footer (`.theme-dark`) and gold as the only accent. Home follows the owner's reference: hero ("دعوتك تبدأ بتصميم استثنائي"), "التصميمات المتاحة" (two product cards), "تجربة الدعوة الرقمية" (four features) and "شاهد دعوة نموذجية".
- **Invitation websites** follow the owner's references: a deep top bar with the couple's monogram in a gold laurel wreath and an RSVP button; a cover where a deep arch (monogram, «دعوة زفاف», names in gold) sits over the card's own artwork; a floating countdown card; time · date · venue columns with "(sample)" tags on sample designs; a venue card with directions beside a line drawing of an arched hall (a drawing, not a stock photo of a hall that isn't the venue); a deep RSVP card (name, guest count, attending / not attending, gold submit); the original card with its QR; a features strip; and a deep footer. The deep tone comes from each design's palette (`theme.deep` overrides it — Ahmed & Abeer uses emerald, per the owner's reference).
- `<meta name="darkreader-lock">` stops the Dark Reader extension from re-painting the designed colours.
- `PhoneFrame` has real iPhone proportions (393×852 screen) and is used by the live device preview.
- Gallery cards show each artwork at its natural proportions in a masonry layout (never cropped).

---

## Important findings about the supplied artwork

These were found while inspecting the assets and are handled explicitly — nothing is invented or silently "fixed":

1. **Ahmed & Abeer QR destination.** The brief gives `https://ahmedalaa8.github.io/Cartoon_v1/?games=1#rsvp`. The QR printed on the **final** artwork (files 10/16) actually decodes to `https://ahmedalaa8.github.io/Cartoon_v1` (the site root). The **luxury** variant (file 14) decodes to the exact brief URL. The artwork is untouched; each demo describes what its QR really opens, and the RSVP button uses the brief's URL. _If the final card should open the RSVP section directly, the QR on the artwork needs to be regenerated by the designer._
2. **Ahmed & Abeer details** (30 July 2027, Eventa hall, Mansoura, Egypt, Google Maps link) come from the couple's live site. That site marks the **start time as unconfirmed**, so no time is shown and the countdown runs to the start of the wedding day on Cairo time.
3. **Sample artwork with invalid or inconsistent dates** — shown as printed, labelled as sample, and given no countdown:
   - `ahmed-sara` "236 ديسمبر 2026", `mohammed-rahaf-pass` "44 ديسمبر 2026", `burgundy-monogram-pass` "1026 ديسمير 2026" (not real dates)
   - `mahmoud-sara` "Friday 26 Dec 2026" (that date is a Saturday), `ahmed-noura-pass` "Friday 20 Dec 2026" (a Sunday)
4. **Filenames don't match content** (e.g. `01_invitation_beige_raised_florals` is a sage-watercolour _entry pass_; `03_invitation_burgundy_calligraphy` is an ivory-lilies invitation). Designs are classified by what the artwork shows; the mapping lives in `scripts/prepare-assets.mjs`.
5. **Only the two Ahmed & Abeer QRs decode.** All other printed QRs are decorative and are labelled as such.
6. **English designs.** The original single files 18/19 were badly cropped and have been removed from the bundle. Adam & Sarah is cut losslessly from the diptych (17) at its white divider. Omar & Lina uses the owner's newest emerald card (`Screenshot 2026-12-12 235832.png`, only 262×352 px — a full-resolution export is needed); the earlier parchment version (`…235314.png`) is kept as a superseded record. Its printed "Saturday, July 30, 2027" is inconsistent (that date is a Friday), so it has no countdown.

---

## Project structure

```
src/
├── app/
│   ├── [locale]/                 # root layout (html lang/dir), not-found, error, loading
│   │   ├── (site)/               # pages with site header/footer: home, designs, passes
│   │   └── (demo)/               # full-screen demos: invitations/[slug], passes/[slug]
│   ├── global-not-found.tsx      # bilingual 404 for URLs that match no route
│   ├── sitemap.ts, robots.ts, icon.svg
├── components/
│   ├── layout/        header, footer, nav, mobile <dialog> menu, language switcher
│   ├── home/          hero + homepage sections
│   ├── gallery/       design card, client gallery, device preview, feature list
│   ├── invitations/   garden-arch/ (default template), InvitationSite (artwork sites), sections, countdown, RSVP form, theme
│   ├── entry-passes/  PassSite template, scan simulation
│   ├── forms/         accessible fields, submit helpers
│   └── ui/            buttons, badges, swatches, icons, phone frame, JSON-LD
├── data/
│   ├── invitations.ts, entry-passes.ts, designs.ts   # all content lives here
│   └── image-manifest.generated.ts                   # written by `npm run assets`
├── i18n/              config (locales, paths), ar/en dictionaries
├── lib/               event-time, gallery, validation (Zod), metadata, routes, fonts, images
│   └── server/        delivery (webhooks) + submissions (business logic)
├── assets/fonts/      self-hosted OFL fonts (+ LICENSES.txt)
├── styles/globals.css design tokens (Tailwind @theme)
├── types/index.ts     data model
public/images/{invitations,entry-passes,thumbnails,qr,og}/
tests/{unit,components,e2e}/
scripts/{prepare-assets,lighthouse}.mjs
```

### Data model

Every design is plain data (`src/types/index.ts`). Components never contain event details — one `InvitationSite` and one `PassSite` template render every design from its configuration:

- `theme` — the artwork's palette as CSS variables (`--inv-*`), plus the name typography (Arabic calligraphy, English script, English classic).
- `event` — `status: "confirmed" | "sample"`, `datePrinted` (verbatim), `date` (ISO; only when the printed date is real and its weekday matches), `times`, `timeConfirmed`, `timeZone`, `venue` (`mapsUrl` only when verified).
- `qr` — `verified` (decoded by the pipeline; destination stored) or `decorative`.
- `invitation` / `pass` — wording transcribed from the artwork; optional `story`, `schedule`, `dressCode`, `gallery` sections render only when supplied.

**Adding an invitation (default):** add a `createInvitation({...})` entry to `src/data/garden-arch-invitations.ts`; it gets `/ar/invitations/<slug>` and `/en/invitations/<slug>` automatically.

**Adding an artwork design:** add the image to the asset folder and an entry to `SOURCES` in `scripts/prepare-assets.mjs`, run `npm run assets`, then add a record to `src/data/invitations.ts` or `entry-passes.ts`. The data tests will tell you if a date/weekday is inconsistent or a file is missing.

### Artwork pipeline (`npm run assets`)

Reads `../my_invite_website_assets/images` (override with `ASSETS_SOURCE`) and:

- copies originals **byte-for-byte** (a test checks the SHA-256);
- writes 720 px WebP gallery thumbnails, 16 px blur placeholders and 1200×630 Open Graph images (artwork placed whole on a canvas, never cropped);
- decodes QRs (jsQR) and, for verified ones, writes a **lossless crop of the original pixels** (re-decoded to prove it still scans). QR crops are served `unoptimized` with `image-rendering: pixelated`, so they are never re-encoded.

At runtime `next/image` serves AVIF/WebP at responsive sizes; only the LCP image of each page is preloaded.

---

## Language & direction

- Every page exists at `/ar/...` and `/en/...`; `<html lang dir>` is set per locale; layout uses logical properties (`ms-`, `ps-`, `start-`) and direction-aware arrows.
- Switching language keeps the current page (and gallery query string).
- **Demo microsites use the design's own language**, independent of the site language: an English design is LTR inside the Arabic site (`<div lang="en" dir="ltr">`), while the slim demo banner stays in the visitor's language.
- Arabic search is normalised (hamza forms, taa marbuta, alef maqsura, diacritics), so "احمد" finds "أحمد".

---

## Deployment (GitHub Pages)

`.github/workflows/nextjs.yml` runs on every push to `master` (or manually): `npm ci` → `npm run build` → uploads `out/` → deploys with GitHub Pages Actions. One-time setup: **Settings → Pages → Source: GitHub Actions**.

- `next.config.ts`: `output: "export"`, `basePath: "/my-invite"`, `trailingSlash: true` (every page is `…/index.html`, so direct visits and refreshes work), `images.unoptimized: true`.
- Plain asset URLs (images, downloads, full-page navigations) get the base path from `withBasePath()` in `src/lib/base-path.ts`; `next/link` adds it on its own.
- `NEXT_PUBLIC_SITE_URL` is the **origin only** (`https://ahmedalaa8.github.io`); the base path is added by the app.

## Backend integration & demo mode

The deployed site has **no backend**: RSVP forms validate in the browser and then say plainly that nothing was sent (demo mode). The server-side code below (`src/lib/server/`) is kept, with its tests, for a future backend deployment; it is not wired to any route in the static export.

RSVP submissions were validated with the same Zod schemas on the client and on the server, then passed to `src/lib/server/submissions.ts`:

| Situation                              | Response                         | What the visitor sees                         |
| -------------------------------------- | -------------------------------- | --------------------------------------------- |
| Webhook URL configured and returns 2xx | `200 {status:"delivered"}`       | "Thank you — sent"                            |
| No webhook configured                  | `200 {status:"demo"}`            | "Checked — demo only, nothing was saved/sent" |
| Webhook fails / unreachable            | `502 {status:"error"}`           | "Something went wrong, try again"             |
| Invalid input                          | `422 {status:"invalid", errors}` | Field-level messages in Arabic/English        |

Also: 16 KB body limit, JSON-only, honeypot field, `Cache-Control: no-store`.

### Environment variables

| Variable               | Purpose                                                                                                       |
| ---------------------- | ------------------------------------------------------------------------------------------------------------- |
| `NEXT_PUBLIC_SITE_URL` | Public origin (no path) for canonical URLs, Open Graph, sitemap, robots (defaults to `http://localhost:3000`) |
| `RSVP_WEBHOOK_URL`     | Where validated RSVPs are POSTed (JSON). Unset → demo mode                                                    |
| `WEBHOOK_SECRET`       | Optional `Authorization: Bearer` token for the webhook                                                        |

### TODO — what remains for production

- **RSVP persistence & guest management:** point `RSVP_WEBHOOK_URL` at a real store (or replace `deliver()` with a database), plus an admin view.
- **Entry-pass validation is a visual simulation only.** Real entry control needs: a pass record per guest, server-generated signed QR tokens, server-side verification at the door, entry status with check-in timestamp, and duplicate-scan protection. The demo never claims a guest was verified.
- **Map links:** only Ahmed & Abeer has a verified Google Maps URL; add `venue.mapsUrl` per event once confirmed.
- **Ahmed & Abeer:** confirm the start time (then add `times` and set `timeConfirmed: true`), and decide whether the final card's QR should open `?games=1#rsvp` (see findings above).
- **English designs:** real names, date and venue when the customers supply them.

---

## Quality & measurements

- **Tests:** 93 Vitest unit/component tests (data integrity and honesty rules, date/time-zone maths, gallery filtering and Arabic search, Zod schema, RSVP service and route handler, RSVP form, gallery, countdown, scan simulation) and 169 Playwright tests (every route in both languages, RTL/LTR, language switch, gallery, device preview, the invitation cover and card, QR/map/RSVP destinations, RSVP validation, 404s, sitemap, no horizontal overflow at 320–1920 px, mobile dialog) across desktop and Pixel 7 profiles.
- **Lighthouse 12.8** (production build served locally, 8 key pages):
  - Desktop: Performance 99–100, Accessibility 100, Best Practices 100, SEO 100; CLS 0–0.012.
  - Mobile (simulated slow 4G, 4× CPU): Accessibility 100, Best Practices 100, SEO 100, CLS 0 everywhere; **Performance 81–90** — only the burgundy pass reaches 90; `/ar` 81, `/en` 84, `/ar/designs` 86, `/ar/invitations/ahmed-abeer` 86, `/en/invitations/omar-lina` 87, `/en/designs` 88, `/en/designs/ahmed-abeer` 89 are below the 90 target; mobile LCP 3.5–4.5 s (target ≤ 2.5 s). Re-measure after deploying behind a CDN; the remaining time is mostly render delay on the throttled CPU.
- Fixes made because of measurements: decorative hero cards were becoming the LCP element (now hidden on phones), staggered card fade-ins delayed LCP (removed), Arabic fonts were 276 KB (subset to ~135 KB; Plex Arabic preloaded to stop a 0.36 CLS from paragraph re-wrapping), scroll reveals and the scan walkthrough's dimmed steps left text below 4.5:1 contrast (now never translucent), and an `h-auto w-auto` artwork caused layout shift (now sized from its aspect ratio).

---

## Environment notes

- **Node:** Vite 7+/Vitest 5 and Lighthouse 13 need Node ≥ 20.19 / 22, so this repo pins Vitest 4 (+ Vite 6) and Lighthouse 12 to run on Node 20.14. On Node 22 you can upgrade them.
- **`.npmrc` sets `legacy-peer-deps=true`** because npm 10.8 crashes (`Cannot read properties of null (reading 'edgesOut')`) resolving Vitest's optional peers.
- **Fonts are self-hosted** (`next/font/local`) because Google Fonts was unreachable from the build machine; this also makes builds offline-safe. Arabic fonts are subset (see `src/assets/fonts/LICENSES.txt`).
- **Playwright uses the installed Google Chrome** (`channel: "chrome"`) because the Playwright browser CDN was unreachable. Set `PW_CHANNEL=""` to use bundled Chromium after `npx playwright install chromium`.
