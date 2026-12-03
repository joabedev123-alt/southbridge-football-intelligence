import type { Dictionary } from "@/i18n/dictionaries/en";
import styles from "./Founder.module.css";

export function Founder({ dict }: { dict: Dictionary }) {
  return (
    <section id="founder" className={`section ${styles.wrap}`}>
      <div className="container">
        <p className="eyebrow">{dict.founder.eyebrow}</p>
        <div className={styles.card}>
          <div className={styles.photo} aria-label={dict.founder.photoPlaceholder}>
            <i className="bi bi-person" aria-hidden="true" />
            <span>{dict.founder.photoPlaceholder}</span>
          </div>
          <div>
            <h2 className={styles.name}>{dict.founder.title}</h2>
            <p className={styles.role}>{dict.founder.role}</p>
            <p className={styles.location}>
              <i className="bi bi-geo-alt" aria-hidden="true" /> {dict.founder.location}
            </p>
            <p className={styles.bio}>{dict.founder.bio}</p>
            <p className={styles.note}>{dict.founder.photoNote}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
