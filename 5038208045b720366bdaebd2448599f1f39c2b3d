"use client";

import { Search, SearchX, X } from "lucide-react";
import { useDeferredValue, useEffect, useId, useMemo, useState } from "react";
import { Button } from "@/components/ui/button";
import { format } from "@/i18n/config";
import {
  filterGallery,
  galleryFilters,
  isGalleryFilter,
  isGallerySort,
  languagesLabel,
  type GalleryFilter,
  type GalleryItem,
  type GallerySort,
} from "@/lib/gallery";
import { cn } from "@/lib/utils";
import type { DesignCategory, Locale } from "@/types";
import { DesignCard } from "./design-card";

export interface GalleryLabels {
  searchLabel: string;
  searchPlaceholder: string;
  clearSearch: string;
  filtersLabel: string;
  sortLabel: string;
  sortFeatured: string;
  sortNewest: string;
  results: string;
  resultsOne: string;
  emptyTitle: string;
  emptyBody: string;
  reset: string;
  filters: Record<GalleryFilter, string>;
  categories: Record<DesignCategory, string>;
  collection: string;
  languages: Record<Locale, string>;
  preview: string;
  featured: string;
  defaultDesign: string;
  realAvailable: string;
  liveDemo: string;
  openOriginal: string;
  previewDemo: string;
  newTab: string;
}

/**
 * Client-side gallery: filtering 15 static items needs no server round-trip.
 * State mirrors to the URL (?filter=&q=&sort=) so filtered views are shareable.
 */
export function Gallery({
  items,
  labels,
  initialFilter = "all",
  filters = galleryFilters,
}: {
  items: GalleryItem[];
  labels: GalleryLabels;
  initialFilter?: GalleryFilter;
  filters?: readonly GalleryFilter[];
}) {
  const [filter, setFilter] = useState<GalleryFilter>(initialFilter);
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState<GallerySort>("featured");
  const deferredQuery = useDeferredValue(query);
  const searchId = useId();
  const sortId = useId();

  // Read the shareable state once on mount (the page itself is statically prerendered).
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const f = params.get("filter");
    const s = params.get("sort");
    /* eslint-disable react-hooks/set-state-in-effect -- one-time hydration from the URL */
    if (isGalleryFilter(f) && filters.includes(f)) setFilter(f);
    if (isGallerySort(s)) setSort(s);
    setQuery(params.get("q") ?? "");
    /* eslint-enable react-hooks/set-state-in-effect */
  }, [filters]);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const set = (key: string, value: string, fallback: string) =>
      value && value !== fallback ? params.set(key, value) : params.delete(key);
    set("filter", filter, initialFilter);
    set("q", deferredQuery.trim(), "");
    set("sort", sort, "featured");
    const search = params.toString();
    window.history.replaceState(window.history.state, "", search ? `?${search}` : window.location.pathname);
  }, [filter, deferredQuery, sort, initialFilter]);

  const visible = useMemo(
    () => filterGallery(items, { filter, query: deferredQuery, sort }),
    [items, filter, deferredQuery, sort],
  );

  const reset = () => {
    setFilter(initialFilter);
    setQuery("");
  };

  return (
    <div>
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div
          role="group"
          aria-label={labels.filtersLabel}
          className="-mx-4 scrollbar-none overflow-x-auto px-4 pb-1 sm:mx-0 sm:px-0"
        >
          <div className="flex w-max gap-2 sm:w-auto sm:flex-wrap">
            {filters.map((f) => (
              <button
                key={f}
                type="button"
                aria-pressed={filter === f}
                onClick={() => setFilter(f)}
                className={cn(
                  "h-10 shrink-0 rounded-full px-4 text-sm font-medium transition-colors",
                  filter === f ? "bg-gold text-bg" : "bg-surface text-ink ring-1 ring-line hover:ring-gold/50",
                )}
              >
                {labels.filters[f]}
              </button>
            ))}
          </div>
        </div>

        <div className="flex gap-2.5">
          <div className="relative flex-1 lg:w-72 lg:flex-none">
            <label htmlFor={searchId} className="sr-only">
              {labels.searchLabel}
            </label>
            <Search
              aria-hidden
              className="pointer-events-none absolute start-3.5 top-1/2 size-4 -translate-y-1/2 text-muted"
            />
            <input
              id={searchId}
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={labels.searchPlaceholder}
              autoComplete="off"
              className="h-11 w-full rounded-full border border-white/10 bg-surface ps-10 pe-10 text-sm text-ink placeholder:text-muted/80 focus:border-gold focus:ring-3 focus:ring-gold/20 focus:outline-none [&::-webkit-search-cancel-button]:hidden"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery("")}
                aria-label={labels.clearSearch}
                className="absolute end-1.5 top-1/2 inline-flex size-8 -translate-y-1/2 items-center justify-center rounded-full text-muted hover:bg-ink/5 hover:text-ink"
              >
                <X aria-hidden className="size-4" />
              </button>
            )}
          </div>
          <label htmlFor={sortId} className="sr-only">
            {labels.sortLabel}
          </label>
          <select
            id={sortId}
            value={sort}
            onChange={(e) => setSort(e.target.value as GallerySort)}
            className="h-11 rounded-full border border-white/10 bg-surface px-4 text-sm text-ink focus:border-gold focus:ring-3 focus:ring-gold/20 focus:outline-none"
          >
            <option value="featured">{labels.sortFeatured}</option>
            <option value="newest">{labels.sortNewest}</option>
          </select>
        </div>
      </div>

      <p className="mt-6 text-sm text-muted" role="status" aria-live="polite">
        {visible.length === 1 ? labels.resultsOne : format(labels.results, { count: visible.length })}
      </p>

      {visible.length > 0 ? (
        // Masonry wall: every artwork keeps its natural proportions.
        <ul className="mt-6 columns-1 gap-6 sm:columns-2 lg:columns-3">
          {visible.map((item, index) => (
            <li key={item.slug} className="mb-6 break-inside-avoid">
              <DesignCard
                item={item}
                eager={index < 3}
                headingLevel="h2"
                labels={{
                  category: item.type === "collection" ? labels.collection : labels.categories[item.category],
                  language: languagesLabel(item, labels.languages),
                  preview: labels.preview,
                  featured: labels.featured,
                  defaultDesign: labels.defaultDesign,
                  realAvailable: labels.realAvailable,
                  liveDemo: labels.liveDemo,
                  openOriginal: labels.openOriginal,
                  previewDemo: labels.previewDemo,
                  newTab: labels.newTab,
                }}
              />
            </li>
          ))}
        </ul>
      ) : (
        <div className="mt-8 flex flex-col items-center rounded-card border border-dashed border-white/15 bg-surface px-6 py-16 text-center">
          <SearchX aria-hidden className="size-10 text-gold" />
          <h2 className="mt-4 font-display text-2xl font-semibold">{labels.emptyTitle}</h2>
          <p className="mt-2 max-w-sm text-sm text-muted">{labels.emptyBody}</p>
          <Button variant="outline" className="mt-6" onClick={reset}>
            {labels.reset}
          </Button>
        </div>
      )}
    </div>
  );
}
