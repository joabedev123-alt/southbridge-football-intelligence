import { localePath, type Locale } from "@/config/site";

export const sections = [
  "about",
  "markets",
  "clubs",
  "agents",
  "methodology",
  "intelligence",
  "recruitment",
  "partnerships",
  "founder",
  "insights",
  "faq",
  "contact",
] as const;

export type SectionId = (typeof sections)[number];

export function homeHref(locale: Locale, hash?: string) {
  const base = localePath(locale);
  return hash ? `${base}#${hash}` : base;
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

export function switchLocaleHref(currentLocale: Locale, nextLocale: Locale, hash?: string) {
  // Preserve equivalent section when switching language
  return homeHref(nextLocale, hash);
}
