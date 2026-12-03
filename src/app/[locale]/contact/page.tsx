import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import { loadLocalePage } from "@/lib/page";
import { FAQ } from "@/components/sections/FAQ";
import { Contact } from "@/components/sections/Contact";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { dict } = await loadLocalePage((await params).locale);
  return {
    title: `${dict.nav.contact} | ${siteConfig.brandName}`,
    description: dict.contact.body,
  };
}

export default async function ContactPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { dict } = await loadLocalePage((await params).locale);
  return (
    <>
      <Contact dict={dict} />
      <FAQ dict={dict} />
    </>
  );
}
