import { notFound } from "next/navigation";
import { isLocale, type Locale } from "@/config/site";
import { getDictionary } from "@/i18n/get-dictionary";
import { Hero } from "@/components/sections/Hero";
import { HomeHighlights } from "@/components/sections/HomeHighlights";
import { MeetingBand } from "@/components/sections/MeetingBand";

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  if (!isLocale(raw)) notFound();
  const locale = raw as Locale;
  const dict = await getDictionary(locale);

  return (
    <>
      <Hero locale={locale} dict={dict} />
      <MeetingBand locale={locale} dict={dict} />
      <HomeHighlights locale={locale} dict={dict} />
    </>
  );
}
