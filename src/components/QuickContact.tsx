"use client";

import type { Dictionary } from "@/i18n/dictionaries/en";
import type { Locale } from "@/config/site";
import { getEmailHref, getScheduleHref, getWhatsAppHref } from "@/lib/contacts";
import { pageHref } from "@/lib/paths";
import { trackEvent } from "@/components/AnalyticsConsent";
import styles from "./QuickContact.module.css";

export function QuickContact({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const schedule = getScheduleHref() || pageHref(locale, "contact");
  const whatsapp = getWhatsAppHref(dict.quickContact.prefillClub) || pageHref(locale, "contact");
  const email =
    getEmailHref(dict.quickContact.emailSubject) || pageHref(locale, "contact");

  return (
    <div className={styles.bar} role="navigation" aria-label={dict.quickContact.label}>
      <a
        className={styles.item}
        href={schedule}
        {...(schedule.startsWith("http")
          ? { target: "_blank", rel: "noopener noreferrer" }
          : {})}
        onClick={() => trackEvent("schedule_click", { source: "quick_bar" })}
      >
        <i className="bi bi-calendar-check" aria-hidden="true" />
        <span>{dict.quickContact.schedule}</span>
      </a>
      <a
        className={styles.item}
        href={whatsapp}
        {...(whatsapp.startsWith("http")
          ? { target: "_blank", rel: "noopener noreferrer" }
          : {})}
      >
        <i className="bi bi-whatsapp" aria-hidden="true" />
        <span>{dict.quickContact.whatsapp}</span>
      </a>
      <a className={styles.item} href={email}>
        <i className="bi bi-envelope" aria-hidden="true" />
        <span>{dict.quickContact.email}</span>
      </a>
    </div>
  );
}
