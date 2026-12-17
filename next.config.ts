import type { NextConfig } from "next";

/**
 * The site is a static export served by GitHub Pages as a project site:
 * https://ahmedalaa8.github.io/my-invite/
 */
const basePath = "/my-invite";

const nextConfig: NextConfig = {
  // Static HTML/CSS/JS in `out/`: no Next.js server, proxy, API routes or custom headers at request time.
  output: "export",
  basePath,
  // `/ar/designs/` is emitted as `ar/designs/index.html`, which GitHub Pages serves on direct visits and refreshes.
  trailingSlash: true,
  // Exposed to client code so plain asset URLs (images, downloads) can carry the base path too.
  env: { NEXT_PUBLIC_BASE_PATH: basePath },
  poweredByHeader: false,
  experimental: {
    // The root layout lives under [locale], so unmatched URLs need their own 404 document.
    globalNotFound: true,
  },
  images: {
    // GitHub Pages has no image optimizer; artwork is already pre-sized by scripts/prepare-assets.mjs.
    unoptimized: true,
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
