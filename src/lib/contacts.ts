import { siteConfig } from "@/config/site";

export function getScheduleHref() {
  return siteConfig.contacts.calendly || "";
}

export function getEmailHref(subject?: string) {
  const email = siteConfig.contacts.email || siteConfig.contacts.scoutingEmail;
  if (!email) return "";
  if (!subject) return `mailto:${email}`;
  return `mailto:${email}?subject=${encodeURIComponent(subject)}`;
}

export function getWhatsAppHref(prefill?: string) {
  const raw = siteConfig.contacts.whatsapp;
  if (!raw) return "";
  const phone = raw.replace(/[^\d]/g, "");
  if (!phone) return "";
  const text = prefill ? `?text=${encodeURIComponent(prefill)}` : "";
  return `https://wa.me/${phone}${text}`;
}

export function hasQuickChannels() {
  return Boolean(getScheduleHref() || getEmailHref() || getWhatsAppHref());
}
