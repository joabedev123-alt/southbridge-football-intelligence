import Image from "next/image";
import Link from "next/link";
import type { Dictionary } from "@/i18n/dictionaries/en";
import type { Locale } from "@/config/site";
import { homeHref } from "@/lib/paths";
import styles from "./Audience.module.css";

export function Agents({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  return (
    <section id="agents" className={styles.section}>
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
        <Link
          href={homeHref(locale, "partnerships")}
          className={`btn btn--secondary btn--block ${styles.cta}`}
        >
          {dict.agents.cta}
        </Link>
      </div>
    </section>
  );
}
