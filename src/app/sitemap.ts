import type { MetadataRoute } from "next";
import { siteConfig, type Locale } from "@/config/site";
import { localePath } from "@/config/site";

const pages = ["", "about", "markets", "clubs", "agents", "insights", "contact"] as const;

export default function sitemap(): MetadataRoute.Sitemap {
  const base = siteConfig.domain.replace(/\/$/, "");
  const lastModified = new Date();

  return siteConfig.locales.flatMap((locale: Locale) =>
    pages.map((page) => ({
      url: `${base}${localePath(locale, page)}`,
      lastModified,
      changeFrequency: page === "" ? "weekly" : "monthly",
      priority: page === "" ? 1 : 0.7,
      alternates: {
        languages: {
          "es-MX": `${base}${localePath("es", page)}`,
          en: `${base}${localePath("en", page)}`,
          "pt-BR": `${base}${localePath("pt", page)}`,
        },
      },
    }))
  );
}
