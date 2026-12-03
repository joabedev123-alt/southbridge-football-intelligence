import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import { loadLocalePage } from "@/lib/page";
import { Agents } from "@/components/sections/Agents";
import { MeetingBand } from "@/components/sections/MeetingBand";
import { AgentForm } from "@/components/forms/AgentForm";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { dict } = await loadLocalePage((await params).locale);
  return {
    title: `${dict.nav.agents} | ${siteConfig.brandName}`,
    description: dict.agents.body,
  };
}

export default async function AgentsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale, dict } = await loadLocalePage((await params).locale);
  return (
    <>
      <Agents locale={locale} dict={dict} />
      <MeetingBand locale={locale} dict={dict} />
      <AgentForm locale={locale} dict={dict} />
    </>
  );
}
