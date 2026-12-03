import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import { loadLocalePage } from "@/lib/page";
import { Clubs } from "@/components/sections/Clubs";
import { MeetingBand } from "@/components/sections/MeetingBand";
import { Intelligence } from "@/components/sections/Intelligence";
import { ClubForm } from "@/components/forms/ClubForm";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { dict } = await loadLocalePage((await params).locale);
  return {
    title: `${dict.nav.clubs} | ${siteConfig.brandName}`,
    description: dict.clubs.body,
  };
}

export default async function ClubsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale, dict } = await loadLocalePage((await params).locale);
  return (
    <>
      <Clubs locale={locale} dict={dict} />
      <MeetingBand locale={locale} dict={dict} />
      <Intelligence dict={dict} />
      <ClubForm locale={locale} dict={dict} />
    </>
  );
}
