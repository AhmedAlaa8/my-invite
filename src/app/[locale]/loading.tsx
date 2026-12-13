/** Pages are prerendered, so this only flashes on slow client navigations. */
export default function Loading() {
  return (
    <div role="status" aria-live="polite" className="flex min-h-[60dvh] items-center justify-center">
      <span className="sr-only">Loading… · جارٍ التحميل…</span>
      <span aria-hidden className="ornament w-40 animate-pulse">
        <span className="size-2 rotate-45 bg-gold" />
      </span>
    </div>
  );
}
