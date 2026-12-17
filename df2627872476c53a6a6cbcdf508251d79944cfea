# My Invite — Website Build Prompt

Build a polished, responsive website called **My Invite** that showcases digital wedding invitations and personal entry passes. The website is a design gallery and interactive demo platform. It must not be only a static image gallery.

## 1. Main objective
Create a premium portfolio/catalog where visitors can:
- Browse all supplied invitation and entry-pass designs.
- Filter designs by category: All, Wedding Invitations, Personal Entry Passes, Arabic, English.
- Open a design detail page.
- Preview a complete sample microsite for that specific invitation or entry pass.
- Switch between desktop and mobile previews.
- Understand the features included with each design.
- Start an inquiry or request a customized version.

## 2. Supplied assets
Use every image in `/images` as a design asset. Preserve the supplied artwork. Do not redraw, recolor, crop, or replace the original artwork in the gallery unless a separate thumbnail crop is needed. Keep the final Ahmed & Abeer design with the exact user-supplied QR image as a featured example.

The bundle includes:
- Arabic wedding invitation designs in beige, ivory, gold, blush, emerald, and burgundy.
- Arabic personal entry-pass designs.
- The latest Ahmed & Abeer invitation with the exact supplied QR artwork.
- Two English invitation concepts:
  - Adam & Sarah: ivory, lilies, champagne gold.
  - Omar & Lina: emerald green, parchment, botanical gold.

The two English concepts currently use placeholder event data. Clearly label dates and venues as sample/placeholder content until the customer supplies real details.

## 3. Main pages
### A. Home / Design Gallery
- Premium hero section with headline: “Your Invitation, Beautifully Personal.”
- Short supporting copy explaining digital invitations and entry passes.
- Primary CTA: “Explore Designs”.
- Category filter chips.
- Responsive card grid with image, design name, category, language, and “Preview Design” action.
- Feature strip: Custom Design, RSVP, QR Code, Venue Map, Countdown, Mobile Friendly.
- A clear contact/inquiry CTA.

### B. Design Details
Every design card opens a unique detail route, for example `/designs/ahmed-abeer`.
Show:
- Large preview of the invitation/entry-pass artwork.
- Design title, category, language, palette, and short description.
- “Preview Full Experience” button.
- “Request This Design” button.
- Related designs.

### C. Full Microsite Demo — one per design
Each design must have its own complete demo experience, not just a larger image.
For wedding invitation demos, include:
1. Welcome / hero section using the selected design's palette and visual language.
2. Couple names and invitation message.
3. Event date and time, only when supplied.
4. Venue name, address, and map link, only when supplied.
5. Countdown, only when a real event date is configured.
6. RSVP form with guest name, attendance response, and guest count.
7. QR section with clear explanation of what the QR opens.
8. Optional story, schedule, dress code, gallery, and guest notes sections when data exists.
9. Footer with couple names and a warm closing line.

For personal entry-pass demos, include:
1. Guest name / pass holder name.
2. Event name, date, and venue.
3. A unique pass identifier only if supplied by the data source.
4. QR display and a clear “Open invitation” or “Validate pass” action.
5. Entry status only when connected to a real validation backend.
6. A note that a visual demo is not a real access-control system unless backend validation is implemented.

### D. Contact / Request a Design
- Simple inquiry form: name, contact method, design selected, invitation or entry pass, notes.
- Do not claim a request was sent unless the form is connected to a working backend.
- If no backend exists, show a clear demo state.

## 4. Design and UX direction
- Premium, elegant, editorial visual style.
- Arabic pages use proper RTL direction and readable Arabic typography.
- English pages use LTR direction and refined serif typography.
- Preserve each invitation's own palette and mood in its microsite demo.
- Use subtle transitions, generous spacing, soft shadows, fine borders, and restrained gold accents.
- Responsive desktop, tablet, and mobile layouts.
- Accessible contrast, keyboard navigation, semantic headings, alt text, and visible focus states.
- Gallery should load efficiently with optimized thumbnails and lazy loading.

## 5. Data model
Represent each design as structured data:
- `id`
- `title`
- `category` (`wedding_invitation` or `entry_pass`)
- `language` (`ar` or `en`)
- `image`
- `palette`
- `description`
- `demoRoute`
- `eventDetails`
- `qr`
- `features`

Keep all event information in data/config files, not hardcoded into page components. Support missing values gracefully by hiding unavailable sections.

## 6. QR code and accuracy rules
- Never invent a date, time, venue, address, phone number, guest name, ticket ID, or event detail.
- Use only details explicitly supplied for that design.
- For the Ahmed & Abeer example, use the exact URL provided by the customer:
  `https://ahmedalaa8.github.io/Cartoon_v1/?games=1#rsvp`
- Use the exact user-provided QR artwork file where the final artwork requires that exact QR image. Do not regenerate or stylize that QR image.
- If a QR code is only decorative or its destination is unknown, label it as a sample and do not imply it is functional.
- A QR code that opens an invitation page is not automatically proof of RSVP or entry validation.
- RSVP submission and pass validation require a real backend/API. If unavailable, clearly mark these interactions as demo-only.

## 7. Technical expectations
- Use a modern component-based frontend framework.
- Build reusable components for gallery cards, filters, invitation previews, detail pages, RSVP forms, QR panels, venue panels, and entry passes.
- Use clean routing with a unique route for every design.
- Keep content and design metadata separate from UI components.
- Include a README with setup/run instructions and a list of required environment variables.
- Include clear TODO notes for backend integrations: RSVP persistence, QR validation, contact form delivery, and map links.

## 8. Acceptance criteria
- Every supplied image appears in the gallery.
- Both English concepts appear as separate designs.
- The latest Ahmed & Abeer artwork is included as a featured design.
- Each design has its own detail route and full microsite demo.
- Invitation demos and entry-pass demos have distinct content structures.
- Arabic is RTL; English is LTR.
- No invented event details are displayed as facts.
- QR, RSVP, and validation behavior is described accurately.
- The site works well on mobile and desktop.
