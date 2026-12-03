import type { Dictionary } from "@/i18n/dictionaries/en";
import styles from "./Methodology.module.css";

export function Methodology({ dict }: { dict: Dictionary }) {
  return (
    <section id="methodology" className={`section ${styles.wrap}`}>
      <div className="container">
        <p className="eyebrow">{dict.methodology.eyebrow}</p>
        <h2 className="section-title">{dict.methodology.title}</h2>
        <div className={styles.card}>
          <ol className={styles.list}>
            {dict.methodology.steps.map((step, index) => (
              <li key={step.name}>
                <span className={styles.num}>{index + 1}</span>
                <div>
                  <h3>{step.name}</h3>
                  <p>{step.body}</p>
                </div>
              </li>
            ))}
          </ol>
          <p className={styles.slogan}>{dict.methodology.slogan}</p>
        </div>
      </div>
    </section>
  );
}
