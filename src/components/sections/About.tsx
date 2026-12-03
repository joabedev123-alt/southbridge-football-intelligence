import type { Dictionary } from "@/i18n/dictionaries/en";
import styles from "./About.module.css";

export function About({ dict }: { dict: Dictionary }) {
  return (
    <section id="about" className={`section ${styles.about}`}>
      <div className="container">
        <p className="eyebrow">{dict.about.eyebrow}</p>
        <h2 className="section-title">{dict.about.title}</h2>
        <div className={styles.copy}>
          <p>{dict.about.p1}</p>
          <p>{dict.about.p2}</p>
          <p>{dict.about.p3}</p>
          <p>{dict.about.p4}</p>
        </div>
      </div>
    </section>
  );
}
