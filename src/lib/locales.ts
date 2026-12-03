import type { Locale } from "@/config/site";

export const localeOptions: Array<{
  code: Locale;
  label: string;
  flagSrc: string;
  country: string;
}> = [
  { code: "es", label: "ES", flagSrc: "/flags/mx.svg", country: "México" },
  { code: "en", label: "EN", flagSrc: "/flags/us.svg", country: "United States" },
  { code: "pt", label: "PT", flagSrc: "/flags/br.svg", country: "Brasil" },
];
