import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { isLocale, siteConfig, type Locale } from "@/config/site";
import { getDictionary } from "@/i18n/get-dictionary";
import { pageHref } from "@/lib/paths";

const slugs = [
  "privacy",
  "terms",
  "compliance",
  "confidentiality",
  "data-protection",
  "estimates",
] as const;

type LegalSlug = (typeof slugs)[number];

function mapSlug(slug: LegalSlug) {
  if (slug === "data-protection") return "data" as const;
  if (slug === "estimates") return "estimates" as const;
  return slug;
}

export function generateStaticParams() {
  return siteConfig.locales.flatMap((locale) =>
    slugs.map((slug) => ({ locale, slug }))
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale: raw, slug } = await params;
  if (!isLocale(raw) || !slugs.includes(slug as LegalSlug)) return {};
  const dict = await getDictionary(raw);
  const key = mapSlug(slug as LegalSlug);
  return {
    title: `${dict.legal[key].title} | ${siteConfig.brandName}`,
    robots: { index: false, follow: false },
  };
}

export default async function LegalPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale: raw, slug } = await params;
  if (!isLocale(raw) || !slugs.includes(slug as LegalSlug)) notFound();
  const locale = raw as Locale;
  const dict = await getDictionary(locale);
  const key = mapSlug(slug as LegalSlug);
  const content = dict.legal[key];

  return (
    <section className="section">
      <div className="container" style={{ maxWidth: "760px" }}>
        <p className="draft-banner">{dict.legal.draftBanner}</p>
        <p className="eyebrow">{dict.footer.legal}</p>
        <h1 className="section-title">{content.title}</h1>
        <div style={{ display: "grid", gap: "1rem", color: "var(--color-gray-soft)" }}>
          {content.body.map((paragraph) => (
            <p key={paragraph} style={{ margin: 0 }}>
              {paragraph}
            </p>
          ))}
        </div>
        <p style={{ marginTop: "2rem" }}>
          <Link href={pageHref(locale, "home")} style={{ color: "var(--color-gold)" }}>
            ← {dict.legal.back}
          </Link>
        </p>
      </div>
    </section>
  );
}
