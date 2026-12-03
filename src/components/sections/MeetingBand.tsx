import type { Dictionary } from "@/i18n/dictionaries/en";
import type { Locale } from "@/config/site";
import { getScheduleHref, getWhatsAppHref } from "@/lib/contacts";
import { pageHref } from "@/lib/paths";
import styles from "./MeetingBand.module.css";

export function MeetingBand({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const schedule = getScheduleHref() || pageHref(locale, "contact");
  const clubsWhatsApp = getWhatsAppHref(dict.quickContact.prefillClub) || pageHref(locale, "contact");
  const agentsWhatsApp =
    getWhatsAppHref(dict.quickContact.prefillAgent) || pageHref(locale, "agents");

  return (
    <section className={`section ${styles.wrap}`}>
      <div className={`container ${styles.inner}`}>
        <div>
          <p className="eyebrow">{dict.meeting.eyebrow}</p>
          <h2 className="section-title">{dict.meeting.title}</h2>
          <p className="section-body">{dict.meeting.body}</p>
        </div>
        <div className={styles.actions}>
          <a
            className="btn btn--primary"
            href={schedule}
            {...(schedule.startsWith("http")
              ? { target: "_blank", rel: "noopener noreferrer" }
              : {})}
          >
            {dict.meeting.ctaClubs}
          </a>
          <a
            className="btn btn--secondary"
            href={agentsWhatsApp.startsWith("http") ? agentsWhatsApp : clubsWhatsApp}
            {...((agentsWhatsApp.startsWith("http") || clubsWhatsApp.startsWith("http"))
              ? { target: "_blank", rel: "noopener noreferrer" }
              : {})}
          >
            {dict.meeting.ctaAgents}
          </a>
        </div>
      </div>
    </section>
  );
}
