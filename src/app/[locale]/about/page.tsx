import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import { loadLocalePage } from "@/lib/page";
import { About } from "@/components/sections/About";
import { Methodology } from "@/components/sections/Methodology";
import { Founder } from "@/components/sections/Founder";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { dict } = await loadLocalePage((await params).locale);
  return {
    title: `${dict.nav.about} | ${siteConfig.brandName}`,
    description: dict.about.p1,
  };
}

export default async function AboutPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { dict } = await loadLocalePage((await params).locale);
  return (
    <>
      <About dict={dict} />
      <Methodology dict={dict} />
      <Founder dict={dict} />
    </>
  );
}
