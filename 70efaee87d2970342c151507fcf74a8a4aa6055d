import type { NextConfig } from "next";

const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
];

const nextConfig: NextConfig = {
  cacheComponents: true,
  // Every route is fully prerendered per locale/slug (ensureStatic = "navigation"), so a
  // classic per-link prefetch already fetches static output. A shared App Shell would only
  // add Suspense fallbacks (and layout shift) to pages that have nothing to stream.
  partialPrefetching: false,
  poweredByHeader: false,
  experimental: {
    // The root layout lives under [locale], so unmatched URLs need their own 404 document.
    globalNotFound: true,
  },
  images: {
    formats: ["image/avif", "image/webp"],
    qualities: [70, 75, 80],
    // Artwork is static; let the optimizer cache variants for a month.
    minimumCacheTTL: 2_592_000,
  },
  async headers() {
    return [
      { source: "/:path*", headers: securityHeaders },
      {
        source: "/images/:path*",
        headers: [{ key: "Cache-Control", value: "public, max-age=86400, stale-while-revalidate=604800" }],
      },
    ];
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
