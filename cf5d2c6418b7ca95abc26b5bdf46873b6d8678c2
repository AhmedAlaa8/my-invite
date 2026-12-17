import { NextResponse, type NextRequest } from "next/server";
import { publishedUrlOf } from "@/data/published-invitations";

const LOCALES = ["ar", "en"] as const;
const DEFAULT_LOCALE = "ar";

/** Pick `en` only when the browser prefers English over Arabic; Arabic is the primary language. */
function preferredLocale(request: NextRequest): string {
  const saved = request.cookies.get("locale")?.value;
  if (saved && (LOCALES as readonly string[]).includes(saved)) return saved;

  const header = request.headers.get("accept-language") ?? "";
  const ranked = header
    .split(",")
    .map((part) => {
      const [tag, q] = part.trim().split(";q=");
      return { lang: tag.toLowerCase().split("-")[0], q: q ? Number(q) : 1 };
    })
    .sort((a, b) => b.q - a.q);
  const match = ranked.find((r) => (LOCALES as readonly string[]).includes(r.lang));
  return match?.lang ?? DEFAULT_LOCALE;
}

/**
 * Send real invitations to their published website, and redirect locale-less URLs
 * (e.g. /designs/ahmed-abeer) to /ar/... or /en/...
 */
export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Real invitations have no local demo: old /invitations/<slug> links go to the couple's own site.
  const invitation = /^(?:\/(?:ar|en))?\/invitations\/([^/]+)\/?$/.exec(pathname);
  const published = invitation && publishedUrlOf(invitation[1]);
  if (published) return NextResponse.redirect(published);

  const hasLocale = LOCALES.some((l) => pathname === `/${l}` || pathname.startsWith(`/${l}/`));
  if (hasLocale) return;

  const url = request.nextUrl.clone();
  url.pathname = `/${preferredLocale(request)}${pathname === "/" ? "" : pathname}`;
  return NextResponse.redirect(url);
}

export const config = {
  // Skip API routes, Next internals, metadata routes and any file with an extension.
  matcher: ["/((?!api|_next|images|fonts|sitemap.xml|robots.txt|favicon.ico|.*\\..*).*)"],
};
