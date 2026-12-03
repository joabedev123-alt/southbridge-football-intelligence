import Image from "next/image";
import type { Dictionary } from "@/i18n/dictionaries/en";
import styles from "./Founder.module.css";

export function Founder({ dict }: { dict: Dictionary }) {
  return (
    <section className={`section ${styles.wrap}`}>
      <div className="container">
        <p className="eyebrow">{dict.founder.eyebrow}</p>
        <div className={styles.card}>
          <div className={styles.photo}>
            <Image
              src="/images/founder.jpg"
              alt={dict.founder.title}
              fill
              sizes="(max-width:768px) 80vw, 220px"
              className={styles.img}
            />
          </div>
          <div>
            <h2 className={styles.name}>{dict.founder.title}</h2>
            <p className={styles.role}>{dict.founder.role}</p>
            <p className={styles.location}>
              <i className="bi bi-geo-alt" aria-hidden="true" /> {dict.founder.location}
            </p>
            <p className={styles.bio}>{dict.founder.bio}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
