import { gardenArchCopy } from "@/components/invitations/garden-arch/copy";
import { softRomanticCopy } from "@/components/invitations/soft-romantic/copy";
import { printedDate, printedTime } from "@/lib/event-time";
import { designImages, decodedQrDestination } from "@/lib/images";
import type { DesignTheme, InvitationDesign } from "@/types";
import type { TemplateInvitation, WebsiteTemplateId } from "@/types/garden-arch";
import { yousefMaryam } from "./garden-arch-invitations";
import { rayanLama } from "./soft-romantic-invitations";
import { AHMED_ABEER_ORIGINAL_URL } from "./published-invitations";

/**
 * Wedding invitation designs.
 *
 * Event content is transcribed exactly from each artwork. Apart from Ahmed & Abeer
 * (a real customer whose invitation is published on their own website — see
 * `published-invitations.ts`), every name, date and venue is sample content and is marked
 * `status: "sample"`. A printed date only becomes `date` (which drives the countdown)
 * when it is a real calendar date whose printed weekday matches.
 *
 * Every design states what it is (`kind`): `published` for the real customer, `demo` for
 * everything else. Designs built on a website template (`website`) take their event details
 * from their template config — see `template-invitations.ts`.
 */

const BLESSING = "بارك الله لهما وبارك عليهما وجمع بينهما في خير";
const BY_GODS_WILL = "وذلك بمشيئة الله تعالى";

const ivoryGold: DesignTheme = {
  background: "#fbf6ec",
  surface: "#fffdf8",
  ink: "#3b2a1a",
  muted: "#6e5a44",
  accent: "#c6a36a",
  accentStrong: "#7f6130",
  onAccent: "#ffffff",
  line: "#eadbc0",
  hero: "radial-gradient(120% 80% at 50% 0%, #fffaf0 0%, #f6ead3 55%, #ecdcbd 100%)",
  nameStyle: "arabic-calligraphy",
  // The owner's reference for this invitation's website: emerald with gold and white lilies.
  deep: "#173f35",
};

const ahmedAbeerEvent: InvitationDesign["event"] = {
  status: "confirmed",
  datePrinted: "30 يوليو 2027",
  weekdayPrinted: "يوم الجمعة",
  date: "2027-07-30",
  // The start time is not confirmed yet (the couple's own site flags it as unconfirmed).
  timeConfirmed: false,
  timeZone: "Africa/Cairo",
  venue: {
    name: "قاعة Eventa",
    city: "المنصورة",
    country: "مصر",
    // Verified: taken from the couple's live invitation site.
    mapsUrl:
      "https://www.google.com/maps/place/Eventa+Hall/@31.050818,31.3892001,17z/data=!3m1!4b1!4m6!3m5!1s0x14f79d60cf452201:0x2b567806180f472f!8m2!3d31.0508134!4d31.3866252!16s%2Fg%2F11lgn3hy6q",
  },
};

const ahmedAbeerInvitation: InvitationDesign["invitation"] = {
  blessing: BLESSING,
  invitationLine: "نتشرف بدعوتكم لحضور حفل زفاف",
  couple: [{ name: "أحمد" }, { name: "عبير" }],
  joiner: "و",
  closingLine: "بحضوركم تكتمل فرحتنا",
  rsvp: { enabled: true, liveUrl: AHMED_ABEER_ORIGINAL_URL },
};

/** Palette of the Garden Arch template, as the catalog's theme fields. */
const gardenArchTheme: DesignTheme = {
  background: "#f7f0e4",
  surface: "#fcf9f2",
  ink: "#20251c",
  muted: "#4f5546",
  accent: "#d6b46a",
  accentStrong: "#a78a45",
  onAccent: "#20251c",
  line: "#e9ddc9",
  hero: "radial-gradient(85% 55% at 50% 30%, #234c31 0%, #17351f 50%, #102b18 100%)",
  dark: true,
  nameStyle: "arabic-calligraphy",
  deep: "#102b18",
};

/** Palette of the Soft Romantic template, as the catalog's theme fields. */
const softRomanticTheme: DesignTheme = {
  background: "#fbf6f0",
  surface: "#fffdfb",
  ink: "#46282f",
  muted: "#6f5157",
  accent: "#cfae78",
  accentStrong: "#5a2f3b",
  onAccent: "#fbf6f0",
  line: "#ecd6d0",
  hero: "linear-gradient(180deg, #f9ebe8 0%, #f3dad6 60%, #f9ebe8 100%)",
  nameStyle: "arabic-calligraphy",
  deep: "#5a2f3b",
};

const TEMPLATE_CATALOG: Record<WebsiteTemplateId, { theme: DesignTheme; copy: typeof gardenArchCopy }> = {
  "soft-romantic": { theme: softRomanticTheme, copy: softRomanticCopy },
  "garden-arch": { theme: gardenArchTheme, copy: gardenArchCopy },
};

/** Catalog fields of a template invitation, derived from its config (no second copy of the details). */
function fromTemplate(
  site: TemplateInvitation,
): Pick<InvitationDesign, "website" | "language" | "languages" | "theme" | "event" | "invitation"> {
  const [language] = site.languages;
  const { theme, copy: copies } = TEMPLATE_CATALOG[site.template];
  const copy = copies[language];
  const names = site.couple[language];
  const printed = printedDate(site.event.date, language);
  return {
    website: site,
    language,
    languages: [...site.languages],
    theme,
    event: {
      status: site.status,
      datePrinted: printed.date,
      weekdayPrinted: printed.weekday,
      date: site.event.date,
      times: [{ label: copy.details.time, display: printedTime(site.event.time, language), at: site.event.time }],
      timeConfirmed: site.status === "confirmed",
      timeZone: site.event.timeZone,
      venue: { name: site.venue.name[language], city: site.venue.city[language] },
    },
    invitation: {
      invitationLine: (site.message?.[language] ?? copy.message).join(" "),
      couple: [{ name: names.first }, { name: names.second }],
      joiner: copy.joiner,
      closingLine: copy.footerThanks,
      rsvp: { enabled: site.rsvp.enabled },
    },
  };
}

export const invitations: InvitationDesign[] = [
  {
    type: "invitation",
    slug: "rayan-lama",
    kind: "demo",
    sequence: 21,
    // Artwork is a capture of the live demo website (scripts/capture-template-previews.mjs);
    // its florals are cut from the studio's blush & pearl design (05).
    sourceFiles: [],
    featured: true,
    isDefault: true,
    title: { ar: "الرومانسية الناعمة", en: "Soft Romantic" },
    description: {
      ar: "وردي ناعم وعاجي دافئ وذهبي شمباني، بزهور مطرّزة باللؤلؤ على خلفية ساتان، وبطاقة دعوة بإطار مزدوج، وعد تنازلي ببلاطات لؤلؤية وتأكيد حضور أنيق. بالعربية والإنجليزية.",
      en: "Soft blush, warm ivory and champagne gold, with pearl-embroidered florals on satin, a double-framed invitation card, pearl countdown tiles and an elegant RSVP. In Arabic and English.",
    },
    style: { ar: "وردي ناعم وعاجي وذهبي شمباني ولؤلؤ", en: "Blush, ivory, champagne gold & pearls" },
    colors: ["pink", "gold", "beige"],
    palette: [
      { name: { ar: "وردي ناعم", en: "Soft blush" }, hex: "#F3DAD6" },
      { name: { ar: "عاجي دافئ", en: "Warm ivory" }, hex: "#FBF6F0" },
      { name: { ar: "ذهبي شمباني", en: "Champagne gold" }, hex: "#CFAE78" },
      { name: { ar: "وردي داكن", en: "Rosewood" }, hex: "#5A2F3B" },
    ],
    alt: {
      ar: "موقع دعوة تجريبية بتصميم الرومانسية الناعمة: زهور مطرّزة باللؤلؤ على خلفية وردية، وبطاقة دعوة عاجية بإطار ذهبي، وعد تنازلي",
      en: "A sample Soft Romantic invitation website: pearl-embroidered blossoms on blush satin, an ivory card in a champagne frame and a countdown",
    },
    images: designImages("rayan-lama"),
    features: ["countdown", "rsvp", "venue-map", "calligraphy", "mobile-first"],
    ...fromTemplate(rayanLama),
  },
  {
    type: "invitation",
    slug: "yousef-maryam",
    sequence: 20,
    sourceFiles: ["yousef-maryam-phone.png"],
    kind: "demo",
    // The approved design: shown with the real work on the homepage, and kept on its own template.
    featured: true,
    title: { ar: "يوسف ومريم", en: "Yousef & Maryam" },
    description: {
      ar: "قوس معماري بالأخضر الداكن بين أعمدة عاجية وزهور الياسمين البيضاء والفوانيس الذهبية، مع بطاقات عد تنازلي أنيقة وتأكيد حضور فاخر وتذييل منحني. متاح بالعربية والإنجليزية.",
      en: "A deep forest-green arch between ivory columns, white jasmine and gold lanterns, with elegant countdown cards, a premium RSVP and a curved footer. In Arabic and English.",
    },
    style: { ar: "أخضر داكن وعاجي وذهبي شمباني", en: "Forest green, ivory & champagne gold" },
    colors: ["emerald", "gold", "beige"],
    palette: [
      { name: { ar: "أخضر داكن", en: "Forest green" }, hex: "#102B18" },
      { name: { ar: "عاجي دافئ", en: "Warm ivory" }, hex: "#F7F0E4" },
      { name: { ar: "ذهبي شمباني", en: "Champagne gold" }, hex: "#D6B46A" },
    ],
    alt: {
      ar: "موقع دعوة يوسف ومريم على الهاتف: قوس أخضر داكن بين أعمدة عاجية وزهور الياسمين، وعد تنازلي وتفاصيل الحفل وتأكيد الحضور",
      en: "The Yousef & Maryam invitation website on a phone: a deep green arch between ivory columns and jasmine, with a countdown, details and RSVP",
    },
    images: designImages("yousef-maryam"),
    features: ["countdown", "rsvp", "venue-map", "calligraphy", "mobile-first"],
    ...fromTemplate(yousefMaryam),
  },
  {
    type: "invitation",
    slug: "ahmed-abeer",
    // The canonical record of the real, published invitation — the only one listed publicly.
    kind: "published",
    sequence: 16,
    sourceFiles: ["16_invitation_ahmed_abeer_final_original_design.png"],
    featured: true,
    title: { ar: "أحمد وعبير", en: "Ahmed & Abeer" },
    description: {
      ar: "تصميمنا المميز: إطار ذهبي على رخام عاجي تحيط به زنابق بيضاء وخط عربي ذهبي، مع رمز QR الأصلي الذي يفتح موقع دعوة العروسين.",
      en: "Our featured design: a gold arch frame on ivory marble, framed by white lilies and gold Arabic calligraphy, with the original QR that opens the couple's invitation website.",
    },
    style: { ar: "عاجي ورخام وزنابق ذهبية", en: "Ivory marble & gold lilies" },
    language: "ar",
    colors: ["gold", "beige"],
    palette: [
      { name: { ar: "عاجي", en: "Ivory" }, hex: "#FBF6EC" },
      { name: { ar: "ذهبي شمباني", en: "Champagne gold" }, hex: "#C6A36A" },
      { name: { ar: "بني دافئ", en: "Warm brown" }, hex: "#3B2A1A" },
    ],
    alt: {
      ar: "دعوة زفاف أحمد وعبير: إطار ذهبي مقوّس على خلفية رخامية عاجية مع زنابق بيضاء ورمز QR",
      en: "Ahmed & Abeer wedding invitation: a gold arched frame on ivory marble with white lilies and a QR code",
    },
    images: designImages("ahmed-abeer"),
    features: ["qr-code", "rsvp", "countdown", "venue-map", "calligraphy", "mobile-first"],
    theme: ivoryGold,
    event: ahmedAbeerEvent,
    qr: {
      kind: "verified",
      // What the printed QR actually encodes (verified by `npm run verify:qr`).
      destination: decodedQrDestination("ahmed-abeer"),
      caption: "فتح صفحة الدعوة",
    },
    invitation: ahmedAbeerInvitation,
  },
  {
    type: "invitation",
    slug: "ahmed-abeer-luxury",
    // The second printed card of the same real invitation (its QR opens the RSVP section).
    // Kept for its verified QR artwork and its page, but never listed: the couple appears once.
    kind: "published",
    variantOf: "ahmed-abeer",
    sequence: 14,
    sourceFiles: ["14_invitation_ahmed_abeer_luxury_qr.png"],
    title: { ar: "أحمد وعبير · رمز تأكيد الحضور", en: "Ahmed & Abeer · RSVP QR edition" },
    description: {
      ar: "نسخة من تصميم أحمد وعبير يفتح رمز QR فيها قسم تأكيد الحضور مباشرة.",
      en: "A version of the Ahmed & Abeer design whose QR opens the RSVP section of the couple's website directly.",
    },
    style: { ar: "عاجي ورخام وزنابق ذهبية", en: "Ivory marble & gold lilies" },
    language: "ar",
    colors: ["gold", "beige"],
    palette: [
      { name: { ar: "عاجي", en: "Ivory" }, hex: "#FBF6EC" },
      { name: { ar: "ذهبي شمباني", en: "Champagne gold" }, hex: "#C6A36A" },
      { name: { ar: "بني دافئ", en: "Warm brown" }, hex: "#3B2A1A" },
    ],
    alt: {
      ar: "نسخة دعوة أحمد وعبير مع رمز QR لتأكيد الحضور",
      en: "Ahmed & Abeer invitation variant with an RSVP QR code",
    },
    images: designImages("ahmed-abeer-luxury"),
    features: ["qr-code", "rsvp", "countdown", "venue-map", "calligraphy", "mobile-first"],
    theme: ivoryGold,
    event: ahmedAbeerEvent,
    qr: {
      kind: "verified",
      destination: decodedQrDestination("ahmed-abeer-luxury"),
      caption: "فتح صفحة الدعوة",
    },
    invitation: ahmedAbeerInvitation,
  },
  {
    type: "invitation",
    slug: "mahmoud-sara",
    kind: "demo",
    sequence: 3,
    sourceFiles: ["03_invitation_burgundy_calligraphy.png"],
    title: { ar: "محمود وسارة", en: "Mahmoud & Sara" },
    description: {
      ar: "قماش كتاني بلون البيج تزيّنه زنابق عاجية بارزة وحروف أولى بخط عربي بني، بأسلوب هادئ وراقٍ.",
      en: "Beige linen with raised ivory lilies and a brown Arabic monogram — calm, tactile and refined.",
    },
    style: { ar: "كتان بيج وزنابق بارزة", en: "Beige linen & raised lilies" },
    language: "ar",
    colors: ["beige"],
    palette: [
      { name: { ar: "كتان", en: "Linen" }, hex: "#EFE9E0" },
      { name: { ar: "عاجي", en: "Ivory" }, hex: "#F8F4EE" },
      { name: { ar: "بني قهوة", en: "Coffee brown" }, hex: "#3A2E25" },
    ],
    alt: {
      ar: "دعوة زفاف محمود وسارة بخلفية كتانية بيج وزنابق عاجية بارزة",
      en: "Mahmoud & Sara wedding invitation on beige linen with raised ivory lilies",
    },
    images: designImages("mahmoud-sara"),
    features: ["qr-code", "rsvp", "event-schedule", "guest-instructions", "calligraphy", "mobile-first"],
    theme: {
      background: "#efe9e0",
      surface: "#f8f4ee",
      ink: "#3a2e25",
      muted: "#66574a",
      accent: "#b79b72",
      accentStrong: "#6e5434",
      onAccent: "#ffffff",
      line: "#dcd1c1",
      hero: "radial-gradient(110% 80% at 50% 10%, #f8f4ee 0%, #ebe3d6 60%, #ddd2c2 100%)",
      nameStyle: "arabic-calligraphy",
    },
    event: {
      status: "sample",
      datePrinted: "26 ديسمبر 2026",
      weekdayPrinted: "يوم الجمعة",
      dateNote: {
        ar: "التاريخ المطبوع (الجمعة 26 ديسمبر 2026) غير متسق، إذ يوافق هذا التاريخ يوم السبت؛ لذلك لا يظهر عدّ تنازلي.",
        en: "The printed date is inconsistent — 26 December 2026 is a Saturday, not a Friday — so no countdown is shown.",
      },
      times: [
        { label: "الاستقبال", display: "8:00 مساءً", at: "20:00" },
        { label: "الزفة", display: "11:00 مساءً", at: "23:00" },
      ],
      venue: { name: "قاعة الفيصلية" },
    },
    qr: { kind: "decorative", caption: "لتأكيد الحضور" },
    invitation: {
      monogram: "م س",
      invitationLine: "يتشرفان بدعوتكم لحضور حفل زفافهما",
      couple: [{ name: "محمود" }, { name: "سارة" }],
      joiner: "و",
      closingLine: "بحضوركم تكتمل فرحتنا",
      notes: ["نرجو عدم التصوير بالهاتف"],
      rsvp: { enabled: true },
    },
  },
  {
    type: "invitation",
    slug: "ahmed-sara",
    kind: "demo",
    sequence: 7,
    sourceFiles: ["07_invitation_arch_flowers_candles.png"],
    title: { ar: "أحمد وسارة", en: "Ahmed & Sara" },
    description: {
      ar: "قوس عاجي تتسلّقه أزهار وردية، وشموع دافئة على أرضية رخامية — تصميم رومانسي ناعم.",
      en: "An ivory archway climbing with blush blossoms and warm candlelight on marble — soft and romantic.",
    },
    style: { ar: "قوس عاجي وأزهار وشموع", en: "Ivory arch, blossoms & candles" },
    language: "ar",
    colors: ["pink", "beige"],
    palette: [
      { name: { ar: "كريمي", en: "Cream" }, hex: "#F6ECE4" },
      { name: { ar: "وردي ناعم", en: "Blush" }, hex: "#E3B5AA" },
      { name: { ar: "بني محمر", en: "Cocoa" }, hex: "#4A3228" },
    ],
    alt: {
      ar: "دعوة زفاف أحمد وسارة داخل قوس عاجي تحيط به أزهار وردية وشموع",
      en: "Ahmed & Sara wedding invitation inside an ivory arch with blush flowers and candles",
    },
    images: designImages("ahmed-sara"),
    features: ["qr-code", "rsvp", "event-schedule", "guest-instructions", "calligraphy", "mobile-first"],
    theme: {
      background: "#f6ece4",
      surface: "#fff9f4",
      ink: "#4a3228",
      muted: "#71564a",
      accent: "#d7a99e",
      accentStrong: "#8a5644",
      onAccent: "#ffffff",
      line: "#ebd7cb",
      hero: "radial-gradient(120% 90% at 50% 0%, #fffaf6 0%, #f8e7de 55%, #efd2c6 100%)",
      nameStyle: "arabic-calligraphy",
    },
    event: {
      status: "sample",
      datePrinted: "236 ديسمبر 2026",
      weekdayPrinted: "يوم الجمعة",
      dateNote: {
        ar: "التاريخ المطبوع على التصميم التجريبي غير صالح، لذلك لا يظهر عدّ تنازلي.",
        en: "The date printed on this sample artwork is not a valid date, so no countdown is shown.",
      },
      times: [
        { label: "الاستقبال", display: "8:00 مساءً", at: "20:00" },
        { label: "الزفة", display: "11:00 مساءً", at: "23:00" },
      ],
      venue: { name: "قاعة الياسمين", city: "جدة" },
    },
    qr: { kind: "decorative", caption: "للتأكيد على الحضور" },
    invitation: {
      invitationLine: "نتشرف بدعوتكم لحضور حفل زفاف",
      couple: [
        { name: "أحمد", lineage: "ابن خالد العتيبي" },
        { name: "سارة", lineage: "ابنة عبدالله القحطاني" },
      ],
      joiner: "و",
      secondaryLine: BY_GODS_WILL,
      closingLine: "بحضوركم تكتمل فرحتنا",
      notes: ["الدعوة شخصية", "نرجو عدم اصطحاب الأطفال"],
      rsvp: { enabled: true },
    },
  },
  {
    type: "invitation",
    slug: "omar-nada",
    kind: "demo",
    sequence: 8,
    sourceFiles: ["08_invitation_emerald_gold_lilies.png"],
    title: { ar: "عمر وندى", en: "Omar & Nada" },
    description: {
      ar: "قوس عاجي بإطار ذهبي، وستارة مخملية زمردية، وزنابق بيضاء وفوانيس مضيئة — فخامة كلاسيكية.",
      en: "An ivory arch in a gold frame with an emerald velvet drape, white lilies and glowing lanterns — classic luxury.",
    },
    style: { ar: "زمردي مخملي وزنابق وفوانيس", en: "Emerald velvet, lilies & lanterns" },
    language: "ar",
    colors: ["emerald", "gold"],
    palette: [
      { name: { ar: "زمردي", en: "Emerald" }, hex: "#173F35" },
      { name: { ar: "عاجي", en: "Ivory" }, hex: "#F7F2E7" },
      { name: { ar: "ذهبي", en: "Gold" }, hex: "#B8955A" },
    ],
    alt: {
      ar: "دعوة زفاف عمر وندى بقوس عاجي وستارة زمردية وزنابق بيضاء وفوانيس",
      en: "Omar & Nada wedding invitation with an ivory arch, emerald drape, white lilies and lanterns",
    },
    images: designImages("omar-nada"),
    features: ["qr-code", "rsvp", "countdown", "event-schedule", "guest-instructions", "calligraphy", "mobile-first"],
    theme: {
      background: "#f7f2e7",
      surface: "#fffcf5",
      ink: "#1f3a2f",
      muted: "#4d5f55",
      accent: "#b8955a",
      accentStrong: "#173f35",
      onAccent: "#f7f2e7",
      line: "#e3d8c1",
      hero: "radial-gradient(120% 90% at 50% 0%, #22564a 0%, #173f35 55%, #0f2a23 100%)",
      dark: true,
      nameStyle: "arabic-calligraphy",
    },
    event: {
      status: "sample",
      datePrinted: "8 يناير 2027",
      weekdayPrinted: "يوم الجمعة",
      date: "2027-01-08",
      timeZone: "Asia/Riyadh",
      times: [
        { label: "الاستقبال", display: "8:00 مساءً", at: "20:00" },
        { label: "الزفة", display: "10:30 مساءً", at: "22:30" },
      ],
      venue: { name: "قاعة درة جدة", city: "جدة" },
    },
    qr: { kind: "decorative", caption: "لتأكيد الحضور" },
    invitation: {
      blessing: BLESSING,
      invitationLine: "نتشرف بدعوتكم لحضور حفل زفاف",
      couple: [
        { name: "عمر", lineage: "ابن عبدالله السبيعي" },
        { name: "ندى", lineage: "ابنة خالد المطيري" },
      ],
      joiner: "و",
      secondaryLine: BY_GODS_WILL,
      closingLine: "بحضوركم تكتمل فرحتنا",
      notes: ["الدعوة شخصية", "نرجو عدم اصطحاب الأطفال"],
      rsvp: { enabled: true },
    },
  },
  {
    type: "invitation",
    // The Wax Seal card: the former default design, kept as an optional classic template.
    slug: "yousef-maryam-wax-seal",
    kind: "demo",
    sequence: 9,
    sourceFiles: ["09_invitation_cream_wax_seal.png"],
    title: { ar: "يوسف ومريم — الختم الشمعي", en: "Yousef & Maryam — Wax Seal" },
    description: {
      ar: "ورق كريمي بحواف ممزقة يدوياً، وختم شمعي برونزي، وباقة زهور مجففة على خلفية خضراء داكنة.",
      en: "Deckle-edged cream paper with a bronze wax seal and a dried-flower posy on deep green — artisanal and warm.",
    },
    style: { ar: "ورق كريمي وختم شمعي", en: "Cream paper & wax seal" },
    language: "ar",
    colors: ["beige", "gold"],
    palette: [
      { name: { ar: "ورق كريمي", en: "Cream paper" }, hex: "#F3ECE0" },
      { name: { ar: "برونزي", en: "Bronze" }, hex: "#B48A5A" },
      { name: { ar: "أخضر داكن", en: "Deep green" }, hex: "#2F3B36" },
    ],
    alt: {
      ar: "دعوة زفاف يوسف ومريم على ورق كريمي مع ختم شمعي برونزي وزهور مجففة",
      en: "Yousef & Maryam wedding invitation on cream paper with a bronze wax seal and dried flowers",
    },
    images: designImages("yousef-maryam-wax-seal"),
    features: ["qr-code", "rsvp", "countdown", "event-schedule", "guest-instructions", "calligraphy", "mobile-first"],
    theme: {
      background: "#f3ece0",
      surface: "#fbf7f0",
      ink: "#2e2a24",
      muted: "#5f574b",
      accent: "#b48a5a",
      accentStrong: "#74522f",
      onAccent: "#ffffff",
      line: "#e2d6c4",
      hero: "radial-gradient(120% 90% at 50% 0%, #3d4a44 0%, #2f3b36 55%, #222b27 100%)",
      dark: true,
      nameStyle: "arabic-calligraphy",
    },
    event: {
      status: "sample",
      datePrinted: "14 يناير 2027",
      weekdayPrinted: "يوم الخميس",
      date: "2027-01-14",
      timeZone: "Asia/Riyadh",
      times: [
        { label: "الاستقبال", display: "7:30 مساءً", at: "19:30" },
        { label: "الزفة", display: "10:00 مساءً", at: "22:00" },
      ],
      venue: { name: "قاعة النخيل", city: "جدة" },
    },
    qr: { kind: "decorative", caption: "لتأكيد الحضور" },
    invitation: {
      blessing: BLESSING,
      invitationLine: "نتشرف بدعوتكم لحضور حفل زفاف",
      couple: [
        { name: "يوسف", lineage: "ابن فهد العتيبي" },
        { name: "مريم", lineage: "ابنة سعود القحطاني" },
      ],
      joiner: "و",
      secondaryLine: BY_GODS_WILL,
      closingLine: "بحضوركم تكتمل فرحتنا",
      notes: ["الدعوة شخصية", "نرجو عدم اصطحاب الأطفال"],
      rsvp: { enabled: true },
    },
  },
  {
    type: "invitation",
    slug: "adam-sarah",
    kind: "demo",
    sequence: 18,
    // The left card of the diptych (17) — the only complete copy of this design.
    sourceFiles: ["17_english_invitation_designs_diptych.png"],
    title: { ar: "آدم وسارة", en: "Adam & Sarah" },
    description: {
      ar: "دعوة إنجليزية بالعاجي والذهبي الشمباني مع زنابق بيضاء وخط يدوي أنيق وإطار ذهبي رفيع.",
      en: "An English invitation in ivory and champagne gold with white lilies, flowing script and a fine gold frame.",
    },
    style: { ar: "عاجي وذهبي شمباني وزنابق بيضاء", en: "Ivory, champagne gold & white lilies" },
    language: "en",
    colors: ["gold", "beige"],
    palette: [
      { name: { ar: "عاجي", en: "Ivory" }, hex: "#FBF7EF" },
      { name: { ar: "ذهبي شمباني", en: "Champagne gold" }, hex: "#C9A866" },
      { name: { ar: "أبيض زنبقي", en: "Lily white" }, hex: "#FFFDF9" },
    ],
    alt: {
      ar: "دعوة زفاف آدم وسارة بالإنجليزية بخط ذهبي وزنابق بيضاء على خلفية عاجية",
      en: "Adam & Sarah wedding invitation in gold script with white lilies on ivory",
    },
    images: designImages("adam-sarah"),
    features: ["rsvp", "countdown", "venue-map", "mobile-first"],
    theme: {
      background: "#fbf7ef",
      surface: "#fffdf9",
      ink: "#3b3024",
      muted: "#66594a",
      accent: "#c9a866",
      accentStrong: "#7f6130",
      onAccent: "#ffffff",
      line: "#eee2ca",
      hero: "radial-gradient(120% 90% at 50% 0%, #fffdf8 0%, #f7eedc 55%, #efe1c3 100%)",
      nameStyle: "english-script",
    },
    event: {
      status: "sample",
      datePrinted: "To Be Announced",
    },
    invitation: {
      invitationLine: "You are cordially invited to celebrate the wedding of",
      couple: [{ name: "Adam" }, { name: "Sarah" }],
      joiner: "&",
      closingLine: "We can't wait to celebrate with you.",
      rsvp: { enabled: true },
    },
  },
  {
    type: "invitation",
    slug: "omar-lina",
    kind: "demo",
    sequence: 19,
    // The owner's newest emerald card (the earlier parchment version, 235314, is superseded).
    sourceFiles: ["Screenshot 2026-12-12 235832.png", "Screenshot 2026-12-12 235314.png"],
    title: { ar: "عمر ولينا", en: "Omar & Lina" },
    description: {
      ar: "دعوة إنجليزية بالزمردي العميق مع خط ذهبي منساب وزنابق بيضاء وأوراق نباتية ذهبية.",
      en: "An English invitation in deep emerald with flowing gold script, white lilies and botanical gold leaves.",
    },
    style: { ar: "زمردي وخط ذهبي وزنابق بيضاء", en: "Emerald, gold script & white lilies" },
    language: "en",
    colors: ["emerald", "gold"],
    palette: [
      { name: { ar: "زمردي", en: "Emerald" }, hex: "#173F35" },
      { name: { ar: "ذهبي", en: "Gold" }, hex: "#C9A866" },
      { name: { ar: "أبيض زنبقي", en: "Lily white" }, hex: "#F8F4EA" },
    ],
    alt: {
      ar: "دعوة زفاف عمر ولينا بالإنجليزية بخط ذهبي على خلفية زمردية مع زنابق بيضاء",
      en: "Omar & Lina wedding invitation in gold script on emerald with white lilies",
    },
    images: designImages("omar-lina"),
    features: ["rsvp", "countdown", "venue-map", "mobile-first"],
    theme: {
      background: "#f5f0e4",
      surface: "#fcf9f1",
      ink: "#173f35",
      muted: "#4b5c53",
      accent: "#b8955a",
      accentStrong: "#173f35",
      onAccent: "#f5f0e4",
      line: "#e2d8c0",
      hero: "radial-gradient(120% 90% at 50% 0%, #22564a 0%, #173f35 55%, #0f2a23 100%)",
      dark: true,
      nameStyle: "english-script",
    },
    // The artwork prints Ahmed & Abeer's real date and venue (30 July 2027, Eventa Hall, Mansoura).
    // A demo must never show a real customer's event, so this demo uses its own sample details.
    event: {
      status: "sample",
      datePrinted: "May 15, 2027",
      weekdayPrinted: "Saturday",
      date: "2027-05-15",
      timeZone: "Asia/Riyadh",
      times: [{ label: "Reception", display: "7:00 PM", at: "19:00" }],
      venue: { name: "The Rosewood Garden Hall", city: "Riyadh", country: "Saudi Arabia" },
    },
    invitation: {
      invitationLine: "You are cordially invited to celebrate the wedding of",
      couple: [{ name: "Omar" }, { name: "Lina" }],
      joiner: "&",
      closingLine: "We would be honored by your presence as we begin our new journey together.",
      rsvp: { enabled: true },
    },
  },
];
