/**
 * The sub-path the site is served from (`/my-invite` on GitHub Pages, set in next.config.ts).
 * `next/link` and the router add it on their own; plain asset URLs (next/image with
 * `unoptimized`, <a href> downloads, full-page navigations, absolute URLs) need it added here.
 */
export const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

/** `/images/x.png` → `/my-invite/images/x.png`. External, protocol-relative and data URLs are left alone. */
export function withBasePath(path: string): string {
  if (!basePath || !path.startsWith("/") || path.startsWith("//")) return path;
  if (path === basePath || path.startsWith(`${basePath}/`)) return path;
  return `${basePath}${path}`;
}
