import type { Metadata } from "next";
import Link from "next/link";
import { fontVariables } from "@/lib/fonts";
import "@/styles/globals.css";

export const metadata: Metadata = {
  title: "404 · My Invite",
  robots: { index: false },
};

/** URLs that match no route at all (the root layout lives under [locale]). Bilingual by design. */
export default function GlobalNotFound() {
  return (
    <html lang="ar" dir="rtl" className={fontVariables}>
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
