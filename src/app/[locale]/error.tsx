"use client";

import { TriangleAlert } from "lucide-react";
import { useParams } from "next/navigation";
import { useEffect } from "react";
import { Button } from "@/components/ui/button";

/** Only the three strings this boundary needs, so no dictionary ships to the client. */
const COPY = {
  ar: { title: "حدث خطأ ما", body: "حدث خطأ غير متوقع أثناء تحميل هذه الصفحة.", retry: "حاول مرة أخرى" },
  en: {
    title: "Something went wrong",
    body: "An unexpected error occurred while loading this page.",
    retry: "Try again",
  },
};

export default function ErrorBoundary({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  const params = useParams<{ locale?: string }>();
  const t = params.locale === "en" ? COPY.en : COPY.ar;

  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <main className="container-page flex min-h-[70dvh] flex-col items-center justify-center py-20 text-center">
      <TriangleAlert aria-hidden className="size-12 text-gold" />
      <h1 className="mt-6 font-display text-display-sm font-semibold">{t.title}</h1>
      <p className="mt-3 max-w-md text-muted">{t.body}</p>
      <Button className="mt-8" onClick={reset}>
        {t.retry}
      </Button>
    </main>
  );
}
