import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import { loadLocalePage } from "@/lib/page";
import { Insights } from "@/components/sections/Insights";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { dict } = await loadLocalePage((await params).locale);
  return {
    title: `${dict.nav.insights} | ${siteConfig.brandName}`,
    description: dict.insights.intro,
  };
}

export default async function InsightsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale, dict } = await loadLocalePage((await params).locale);
  return <Insights locale={locale} dict={dict} />;
}
