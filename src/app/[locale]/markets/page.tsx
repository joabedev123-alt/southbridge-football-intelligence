import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import { loadLocalePage } from "@/lib/page";
import { Markets } from "@/components/sections/Markets";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { dict } = await loadLocalePage((await params).locale);
  return {
    title: `${dict.nav.markets} | ${siteConfig.brandName}`,
    description: dict.markets.intro,
  };
}

export default async function MarketsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { dict } = await loadLocalePage((await params).locale);
  return <Markets dict={dict} />;
}
