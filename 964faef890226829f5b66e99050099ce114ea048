import localFont from "next/font/local";

/**
 * Self-hosted fonts (OFL, from @fontsource — see src/assets/fonts/LICENSES.txt), so builds
 * never depend on reaching Google Fonts. Only the weights the design uses are shipped.
 *
 * Preloading: the two UI faces (Latin + subset Arabic, ~107 KB) are preloaded. Display faces
 * load on first use with `display: swap`; their size-adjusted fallbacks limit layout shift.
 */

export const inter = localFont({
  src: "../assets/fonts/inter-latin-wght-normal.woff2",
  weight: "100 900",
  variable: "--font-inter",
  display: "swap",
});

/** Subset to the Arabic block + digits/punctuation (see LICENSES.txt); weight 500 renders as 400. */
export const plexArabic = localFont({
  src: [
    { path: "../assets/fonts/ibm-plex-sans-arabic-arabic-400-normal.woff2", weight: "400" },
    { path: "../assets/fonts/ibm-plex-sans-arabic-arabic-700-normal.woff2", weight: "700" },
  ],
  variable: "--font-plex-arabic",
  display: "swap",
  // Preloaded: Arabic is the primary language, and a late swap re-wraps Arabic paragraphs
  // (fallback metrics can't match Arabic glyph widths), which shifted the gallery layout.
  preload: true,
});

/** Display face for Arabic names and headings. */
export const amiri = localFont({
  src: "../assets/fonts/amiri-arabic-700-normal.woff2",
  weight: "700",
  variable: "--font-amiri",
  display: "swap",
  preload: false,
  adjustFontFallback: "Times New Roman",
});

/** Display face for English headings. */
export const cormorant = localFont({
  src: [
    { path: "../assets/fonts/cormorant-garamond-latin-600-normal.woff2", weight: "600" },
    { path: "../assets/fonts/cormorant-garamond-latin-700-normal.woff2", weight: "700" },
  ],
  variable: "--font-cormorant",
  display: "swap",
  preload: false,
  adjustFontFallback: "Times New Roman",
});

/** Script face used only for the Adam & Sarah names. */
export const pinyon = localFont({
  src: "../assets/fonts/pinyon-script-latin-400-normal.woff2",
  weight: "400",
  variable: "--font-pinyon",
  display: "swap",
  preload: false,
  adjustFontFallback: false,
});

/** Ruqaa calligraphy used only for the Yousef & Maryam demo names. Not subset (OFL with a reserved name). */
export const arefRuqaa = localFont({
  src: "../assets/fonts/aref-ruqaa-arabic-700-normal.woff2",
  weight: "700",
  variable: "--font-aref-ruqaa",
  display: "swap",
  preload: false,
  adjustFontFallback: "Times New Roman",
});

export const fontVariables = [inter, plexArabic, amiri, cormorant, pinyon, arefRuqaa].map((f) => f.variable).join(" ");
