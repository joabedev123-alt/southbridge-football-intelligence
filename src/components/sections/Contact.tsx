"use client";

import type { Dictionary } from "@/i18n/dictionaries/en";
import { siteConfig } from "@/config/site";
import { getEmailHref, getScheduleHref, getWhatsAppHref } from "@/lib/contacts";
import { trackEvent } from "@/components/AnalyticsConsent";
import styles from "./Contact.module.css";

function ContactCard({
  icon,
  title,
  value,
  href,
  onClick,
}: {
  icon: string;
  title: string;
  value: string;
  href?: string;
  onClick?: () => void;
}) {
  const content = (
    <>
      <i className={`bi ${icon}`} aria-hidden="true" />
      <strong>{title}</strong>
      <span>{value}</span>
    </>
  );

  if (!href) {
    return <div className={styles.card}>{content}</div>;
  }

  return (
    <a
      className={styles.card}
      href={href}
      target={href.startsWith("http") ? "_blank" : undefined}
      rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
      onClick={onClick}
    >
      {content}
    </a>
  );
}

export function Contact({ dict }: { dict: Dictionary }) {
  const { email, whatsappDisplay, calendly } = siteConfig.contacts;
  const scheduleHref = getScheduleHref();
  const emailHref = getEmailHref(dict.quickContact.emailSubject);
  const whatsappHref = getWhatsAppHref(dict.quickContact.prefillClub);

  return (
    <section className={`section ${styles.wrap}`}>
      <div className="container">
        <p className="eyebrow">{dict.contact.eyebrow}</p>
        <h2 className="section-title">{dict.contact.title}</h2>
        <p className="section-body">{dict.contact.body}</p>

        <div className={styles.grid}>
          <ContactCard
            icon="bi-calendar-check"
            title={dict.contact.schedule}
            value={calendly ? dict.contact.schedule : dict.contact.quickTitle}
            href={scheduleHref || emailHref || undefined}
            onClick={() => trackEvent("schedule_click", { source: "contact" })}
          />
          <ContactCard
            icon="bi-envelope"
            title={dict.contact.email}
            value={email || dict.contact.email}
            href={emailHref || undefined}
          />
          <ContactCard
            icon="bi-whatsapp"
            title={dict.contact.whatsapp}
            value={whatsappDisplay || dict.contact.whatsapp}
            href={whatsappHref || undefined}
          />
        </div>

        <div className={styles.quick}>
          <h3>{dict.contact.quickTitle}</h3>
          <p>{dict.contact.quickBody}</p>
        </div>
      </div>
    </section>
  );
}
