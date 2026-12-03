"use client";

import { siteConfig } from "@/config/site";

/**
 * Placeholder for consent-gated analytics.
 * Events should never include personal form fields.
 */
export function AnalyticsConsent() {
  if (!siteConfig.analytics.gaId) return null;
  return null;
}

export function trackEvent(
  name: "scouting_request" | "partnership_proposal" | "schedule_click",
  payload: Record<string, string | number | boolean> = {}
) {
  if (typeof window === "undefined") return;
  const safe = { ...payload };
  delete safe.email;
  delete safe.name;
  delete safe.whatsapp;
  delete safe.phone;
  window.dispatchEvent(new CustomEvent("sb-analytics", { detail: { name, payload: safe } }));
  // GA wiring is intentional no-op until consent + ID are configured.
  const w = window as Window & { gtag?: (...args: unknown[]) => void };
  if (siteConfig.analytics.gaId && typeof w.gtag === "function") {
    w.gtag("event", name, safe);
  }
}
