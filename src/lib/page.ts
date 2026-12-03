import { notFound } from "next/navigation";
import { isLocale, type Locale } from "@/config/site";
import { getDictionary } from "@/i18n/get-dictionary";

export async function loadLocalePage(rawLocale: string) {
  if (!isLocale(rawLocale)) notFound();
  const locale = rawLocale as Locale;
  const dict = await getDictionary(locale);
  return { locale, dict };
}
