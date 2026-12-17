import type { Metadata } from "next";
import Link from "next/link";
import { publishedInvitationUrls } from "@/data/published-invitations";
import { basePath } from "@/lib/base-path";
import { fontVariables } from "@/lib/fonts";
import "@/styles/globals.css";

/**
 * GitHub Pages serves this page for every unknown URL, and the static export has no proxy, so the
 * old redirects run here in the browser: real invitations (/invitations/<slug>) go to the couple's
 * published website, and locale-less URLs (/designs/x) open in Arabic (/ar/designs/x/), or in
 * English only when the visitor chose it with the language switcher.
 */
const redirectScript = String.raw`(function (base, published) {
  var path = location.pathname;
  if (path.indexOf(base) !== 0) return;
  var rest = path.slice(base.length) || "/";
  var invitation = /^(?:\/(?:ar|en))?\/invitations\/([^/]+)\/?$/.exec(rest);
  if (invitation && Object.prototype.hasOwnProperty.call(published, invitation[1])) {
    location.replace(published[invitation[1]]);
    return;
  }
  if (/^\/(?:ar|en)(?:\/|$)/.test(rest)) return;
  var locale = (document.cookie.match(/(?:^|;\s*)locale=(ar|en)(?:;|$)/) || [])[1];
  if (!/\/$/.test(rest) && !/\.[^/]*$/.test(rest)) rest += "/";
  location.replace(base + "/" + (locale || "ar") + rest + location.search + location.hash);
})(${JSON.stringify(basePath)}, ${JSON.stringify(publishedInvitationUrls)});`;

export const metadata: Metadata = {
  title: "404 · دعوتي",
  robots: { index: false },
};

/** URLs that match no route at all (the root layout lives under [locale]). Bilingual by design. */
export default function GlobalNotFound() {
  return (
    <html lang="ar" dir="rtl" className={fontVariables}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: redirectScript }} />
      </head>
      <body className="flex min-h-dvh items-center justify-center p-6">
        <main className="max-w-lg text-center">
          <p className="font-display text-7xl font-semibold text-gold">404</p>
          <h1 className="mt-4 font-display text-3xl font-semibold">لم نعثر على هذه الصفحة</h1>
          <p lang="en" dir="ltr" className="mt-1 font-display text-2xl text-muted">
            This page couldn&apos;t be found
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link href="/ar/designs" className="rounded-full bg-gold px-5 py-3 text-sm font-medium text-bg">
              اذهب إلى المعرض
            </Link>
            <Link
              href="/en/designs"
              lang="en"
              className="rounded-full px-5 py-3 text-sm font-medium text-ink ring-1 ring-line"
            >
              Go to the gallery
            </Link>
          </div>
        </main>
      </body>
    </html>
  );
}
