import type { Metadata } from "next";
import type { ReactNode } from "react";
import { notFound } from "next/navigation";
import { isLocale, siteConfig, type Locale } from "@/config/site";
import { getDictionary } from "@/i18n/get-dictionary";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { QuickContact } from "@/components/QuickContact";
import { AnalyticsConsent } from "@/components/AnalyticsConsent";

export function generateStaticParams() {
  return siteConfig.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale: raw } = await params;
  if (!isLocale(raw)) return {};
  const locale = raw as Locale;
  const dict = await getDictionary(locale);
  const base = siteConfig.domain.replace(/\/$/, "");
  const path = locale === "es" ? "/" : `/${locale}`;

  return {
    title: dict.meta.title,
    description: dict.meta.description,
    metadataBase: new URL(base),
    alternates: {
      canonical: `${base}${path}`,
      languages: {
        "es-MX": `${base}/`,
        en: `${base}/en`,
        "pt-BR": `${base}/pt`,
        "x-default": `${base}/`,
      },
    },
    openGraph: {
      title: dict.meta.title,
      description: dict.meta.description,
      url: `${base}${path}`,
      siteName: `${siteConfig.brandName} ${siteConfig.brandSubtitle}`,
      locale: locale === "es" ? "es_MX" : locale === "pt" ? "pt_BR" : "en_US",
      type: "website",
      images: [{ url: "/images/hero-director.jpg", width: 1200, height: 630 }],
    },
    twitter: {
      card: "summary_large_image",
      title: dict.meta.title,
      description: dict.meta.description,
      images: ["/images/hero-director.jpg"],
    },
    robots: {
      index: true,
      follow: true,
    },
  };
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  if (!isLocale(raw)) notFound();
  const locale = raw as Locale;
  const dict = await getDictionary(locale);

  return (
    <div lang={locale === "pt" ? "pt-BR" : locale === "es" ? "es-MX" : "en"}>
      <Header locale={locale} dict={dict} />
      <main id="main">{children}</main>
      <Footer locale={locale} dict={dict} />
      <QuickContact locale={locale} dict={dict} />
      <AnalyticsConsent />
    </div>
  );
}
