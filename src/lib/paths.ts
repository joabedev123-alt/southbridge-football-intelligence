import { isLocale, localePath, type Locale } from "@/config/site";

export const pages = {
  home: "",
  about: "about",
  markets: "markets",
  clubs: "clubs",
  agents: "agents",
  insights: "insights",
  contact: "contact",
} as const;

export type PageKey = keyof typeof pages;

export const navPages: PageKey[] = [
  "home",
  "about",
  "markets",
  "clubs",
  "agents",
  "insights",
  "contact",
];

export function pageHref(locale: Locale, page: PageKey = "home", hash?: string) {
  const base = localePath(locale, pages[page]);
  return hash ? `${base}#${hash}` : base;
}

/** @deprecated Prefer pageHref — kept for gradual migration */
export function homeHref(locale: Locale, pageOrHash?: string) {
  if (!pageOrHash) return pageHref(locale, "home");
  if (pageOrHash in pages) return pageHref(locale, pageOrHash as PageKey);
  // Legacy hash support mapped to pages when possible
  const hashToPage: Record<string, PageKey> = {
    about: "about",
    markets: "markets",
    clubs: "clubs",
    recruitment: "clubs",
    agents: "agents",
    partnerships: "agents",
    insights: "insights",
    contact: "contact",
    faq: "contact",
    founder: "about",
    methodology: "about",
    intelligence: "clubs",
  };
  const mapped = hashToPage[pageOrHash];
  if (mapped) {
    const hash =
      pageOrHash === "recruitment" || pageOrHash === "partnerships" || pageOrHash === "faq"
        ? pageOrHash
        : undefined;
    return pageHref(locale, mapped, hash);
  }
  return pageHref(locale, "home", pageOrHash);
}

export function legalHref(
  locale: Locale,
  slug:
    | "privacy"
    | "terms"
    | "compliance"
    | "confidentiality"
    | "data-protection"
    | "estimates"
) {
  return localePath(locale, `legal/${slug}`);
}

/** Strip locale prefix from a pathname and rebuild for the target locale. */
export function switchLocaleHref(pathname: string, nextLocale: Locale) {
  const segments = pathname.split("/").filter(Boolean);
  const rest =
    segments[0] && isLocale(segments[0]) ? segments.slice(1) : segments;
  return localePath(nextLocale, rest.join("/"));
}

export function getActivePage(pathname: string): PageKey {
  const segments = pathname.split("/").filter(Boolean);
  const rest =
    segments[0] && isLocale(segments[0]) ? segments.slice(1) : segments;
  const slug = rest[0] || "";
  if (!slug) return "home";
  if (slug === "legal") return "home";
  if ((Object.keys(pages) as PageKey[]).includes(slug as PageKey)) {
    return slug as PageKey;
  }
  return "home";
}
