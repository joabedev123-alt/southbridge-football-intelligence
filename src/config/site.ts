export const siteConfig = {
  brandName: "Southbridge",
  brandSubtitle: "Football Intelligence",
  domain: process.env.NEXT_PUBLIC_SITE_URL || "https://southbridge-web.vercel.app",
  founder: {
    name: "Elvis Martins",
    role: "Founder & Business Development",
    location: "United States",
  },
  contacts: {
    email: process.env.NEXT_PUBLIC_CONTACT_EMAIL || "",
    scoutingEmail: process.env.NEXT_PUBLIC_SCOUTING_EMAIL || "",
    whatsapp: process.env.NEXT_PUBLIC_WHATSAPP || "",
    whatsappDisplay: process.env.NEXT_PUBLIC_WHATSAPP_DISPLAY || "",
    calendly: process.env.NEXT_PUBLIC_CALENDLY_URL || "",
    linkedin: process.env.NEXT_PUBLIC_LINKEDIN_URL || "",
  },
  analytics: {
    gaId: process.env.NEXT_PUBLIC_GA_ID || "",
  },
  integrations: {
    hubspotEnabled: Boolean(process.env.HUBSPOT_ACCESS_TOKEN),
  },
  defaultLocale: "es" as const,
  locales: ["es", "en", "pt"] as const,
  social: {
    linkedin: process.env.NEXT_PUBLIC_LINKEDIN_URL || "",
    x: process.env.NEXT_PUBLIC_X_URL || "",
  },
};

export type Locale = (typeof siteConfig.locales)[number];

export function isLocale(value: string): value is Locale {
  return (siteConfig.locales as readonly string[]).includes(value);
}

export function localePath(locale: Locale, path = "") {
  const clean = path.replace(/^\//, "");
  if (locale === siteConfig.defaultLocale) {
    return clean ? `/${clean}` : "/";
  }
  return clean ? `/${locale}/${clean}` : `/${locale}`;
}
