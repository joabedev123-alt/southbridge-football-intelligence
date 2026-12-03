import Image from "next/image";
import Link from "next/link";
import type { Dictionary } from "@/i18n/dictionaries/en";
import type { Locale } from "@/config/site";
import { pageHref } from "@/lib/paths";
import styles from "./Audience.module.css";

export function Clubs({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  return (
    <section className={styles.section}>
      <div className={styles.photo}>
        <Image
          src="/images/clubs-training.jpg"
          alt=""
          fill
          sizes="100vw"
          className={styles.img}
        />
      </div>
      <div className={`container ${styles.panel}`}>
        <p className="eyebrow">{dict.clubs.eyebrow}</p>
        <h2 className="section-title">{dict.clubs.title}</h2>
        <p className="section-body">{dict.clubs.body}</p>
        <ul className="check-list">
          {dict.clubs.checks.map((item) => (
            <li key={item}>
              <i className="bi bi-check-circle" aria-hidden="true" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
        <Link
          href={pageHref(locale, "clubs", "recruitment")}
          className={`btn btn--primary btn--block ${styles.cta}`}
        >
          {dict.clubs.cta}
          <i className="bi bi-chevron-right" aria-hidden="true" />
        </Link>

        <div className={styles.services}>
          <h3>{dict.clubs.servicesTitle}</h3>
          <div className={styles.grid}>
            {dict.clubs.services.map((service) => (
              <article key={service.name}>
                <h4>{service.name}</h4>
                <p>{service.desc}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
