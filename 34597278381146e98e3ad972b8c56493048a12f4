import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import type { ImgHTMLAttributes } from "react";
import { describe, expect, it, vi } from "vitest";
import { Gallery } from "@/components/gallery/gallery";
import { listedDesigns as designs } from "@/data/designs";
import en from "@/i18n/dictionaries/en";
import { galleryLabels, toGalleryItem } from "@/lib/gallery-items";

vi.mock("next/image", () => ({
  default: ({
    fill,
    preload,
    placeholder,
    blurDataURL,
    ...props
  }: ImgHTMLAttributes<HTMLImageElement> & Record<string, unknown>) => (
    // eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text -- test stand-in for next/image
    <img
      {...props}
      data-fill={String(!!fill)}
      data-preload={String(!!preload)}
      data-placeholder={String(placeholder)}
      data-blur={String(!!blurDataURL)}
    />
  ),
}));

const items = designs.map((d) => toGalleryItem(d, "en"));

function setup() {
  window.history.replaceState(null, "", "/en/designs");
  const user = userEvent.setup();
  render(<Gallery items={items} labels={galleryLabels(en)} />);
  return user;
}

const cards = () => screen.queryAllByRole("article");

describe("Gallery", () => {
  it("renders every design with a link to its page (a real invitation opens its own site)", () => {
    setup();
    expect(cards()).toHaveLength(designs.length);
    expect(screen.getByRole("link", { name: "Omar & Lina" })).toHaveAttribute("href", "/en/designs/omar-lina");
    const real = screen.getAllByRole("link", { name: /^Ahmed & Abeer/ })[0];
    expect(real).toHaveAttribute("href", "https://ahmedalaa8.github.io/Cartoon_v1/?games=1#rsvp");
    expect(real).toHaveAttribute("target", "_blank");
    // One card for the real couple, never a duplicate.
    expect(screen.getAllByRole("heading", { name: /Ahmed & Abeer/ })).toHaveLength(1);
  });

  it("shows the default design first, with its own badge and a live demo", () => {
    setup();
    const first = cards()[0];
    expect(first).toHaveTextContent("Soft Romantic");
    expect(first).toHaveTextContent(en.labels.defaultDesign);
    expect(first).toHaveTextContent("Arabic / English");
    expect(first.querySelector('a[href="/en/invitations/rayan-lama"]')).not.toBeNull();
  });

  it("filters by chip and reflects the state in the URL", async () => {
    const user = setup();
    await user.click(screen.getByRole("button", { name: en.gallery.filters.en }));
    expect(screen.getByRole("button", { name: en.gallery.filters.en })).toHaveAttribute("aria-pressed", "true");
    expect(cards()).toHaveLength(5); // the three English designs + the two bilingual template designs
    expect(window.location.search).toBe("?filter=en");
    expect(screen.getByRole("status")).toHaveTextContent("5 designs");
  });

  it("searches and shows a helpful empty state with a reset", async () => {
    const user = setup();
    await user.type(screen.getByRole("searchbox", { name: en.gallery.searchLabel }), "no-such-design");
    expect(await screen.findByRole("heading", { name: en.gallery.emptyTitle })).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: en.gallery.reset }));
    expect(cards()).toHaveLength(designs.length);
  });

  it("restores a shared filter from the URL", () => {
    window.history.replaceState(null, "", "/en/designs?filter=entry-pass");
    render(<Gallery items={items} labels={galleryLabels(en)} />);
    expect(cards()).toHaveLength(6);
  });

  it("lazy-loads below-the-fold thumbnails", () => {
    setup();
    const images = screen.getAllByRole("img");
    expect(images[0]).toHaveAttribute("loading", "eager");
    expect(images.at(-1)).toHaveAttribute("loading", "lazy");
    expect(images.every((img) => img.getAttribute("src")?.startsWith("/images/thumbnails/"))).toBe(true);
  });
});
