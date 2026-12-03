import Image from "next/image";
import Link from "next/link";
import type { Dictionary } from "@/i18n/dictionaries/en";
import type { Locale } from "@/config/site";
import { getScheduleHref, getWhatsAppHref } from "@/lib/contacts";
import { pageHref } from "@/lib/paths";
import styles from "./Audience.module.css";

export function Agents({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const schedule = getScheduleHref() || pageHref(locale, "contact");
  const whatsapp =
    getWhatsAppHref(dict.quickContact.prefillAgent) || pageHref(locale, "contact");

  return (
    <section className={styles.section}>
      <div className={styles.photo}>
        <Image
          src="/images/agents-meeting.jpg"
          alt=""
          fill
          sizes="100vw"
          className={styles.img}
        />
      </div>
      <div className={`container ${styles.panel}`}>
        <p className="eyebrow eyebrow--muted">{dict.agents.eyebrow}</p>
        <h2 className="section-title">{dict.agents.title}</h2>
        <p className="section-body">{dict.agents.body}</p>
        <ul className="check-list">
          {dict.agents.checks.map((item) => (
            <li key={item}>
              <i className="bi bi-check-circle" aria-hidden="true" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
        <div className={styles.ctas}>
          <a
            href={schedule}
            className={`btn btn--primary btn--block ${styles.cta}`}
            {...(schedule.startsWith("http")
              ? { target: "_blank", rel: "noopener noreferrer" }
              : {})}
          >
            {dict.agents.cta}
            <i className="bi bi-calendar-check" aria-hidden="true" />
          </a>
          <a
            href={whatsapp}
            className={`btn btn--secondary btn--block ${styles.cta}`}
            {...(whatsapp.startsWith("http")
              ? { target: "_blank", rel: "noopener noreferrer" }
              : {})}
          >
            {dict.hero.ctaSecondary}
            <i className="bi bi-whatsapp" aria-hidden="true" />
          </a>
          <Link href={pageHref(locale, "agents", "partnerships")} className={styles.secondaryLink}>
            {dict.agents.ctaSecondary}
            <i className="bi bi-chevron-right" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
