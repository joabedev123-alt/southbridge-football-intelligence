import type { Dictionary } from "@/i18n/dictionaries/en";
import styles from "./Intelligence.module.css";

export function Intelligence({ dict }: { dict: Dictionary }) {
  const score = 87;

  return (
    <section id="intelligence" className={`section ${styles.wrap}`}>
      <div className="container">
        <p className="eyebrow">{dict.intelligence.eyebrow}</p>
        <h2 className="section-title">{dict.intelligence.title}</h2>

        <article className={styles.card}>
          <div className={styles.top}>
            <div>
              <p className={styles.label}>{dict.intelligence.title}</p>
              <h3>{dict.intelligence.position}</h3>
              <p className={styles.meta}>
                <span aria-hidden="true">🇧🇷</span> {dict.intelligence.meta}
              </p>
              <span className={styles.badge}>{dict.intelligence.demoLabel}</span>
            </div>
            <div className={styles.pitch} aria-hidden="true">
              <span className={styles.dot} style={{ top: "18%", left: "18%" }} />
              <span className={styles.dot} style={{ top: "18%", right: "18%" }} />
            </div>
          </div>

          <div className={styles.stats}>
            <div>
              <strong>{dict.intelligence.stats.age}</strong>
              <span>{dict.intelligence.labels.age}</span>
            </div>
            <div>
              <strong>{dict.intelligence.stats.height}</strong>
              <span>{dict.intelligence.labels.height}</span>
            </div>
            <div>
              <strong>{dict.intelligence.stats.foot}</strong>
              <span>{dict.intelligence.labels.foot}</span>
            </div>
            <div>
              <strong>{dict.intelligence.stats.minutes}</strong>
              <span>{dict.intelligence.labels.minutes}</span>
            </div>
            <div>
              <strong>{dict.intelligence.stats.goals}</strong>
              <span>{dict.intelligence.labels.goals}</span>
            </div>
            <div>
              <strong>{dict.intelligence.stats.assists}</strong>
              <span>{dict.intelligence.labels.assists}</span>
            </div>
          </div>

          <div className={styles.tech}>
            <h4>{dict.intelligence.labels.technical}</h4>
            <ul>
              {dict.intelligence.skills.map((skill) => (
                <li key={skill.name}>
                  <div className={styles.skillHead}>
                    <span>{skill.name}</span>
                    <span aria-label={`${skill.name}: ${skill.value}`}>{skill.value}</span>
                  </div>
                  <div
                    className={styles.bar}
                    role="meter"
                    aria-valuenow={skill.value}
                    aria-valuemin={0}
                    aria-valuemax={100}
                    aria-label={`${skill.name} ${skill.value}`}
                  >
                    <span style={{ width: `${skill.value}%` }} />
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <div className={styles.market}>
            <div>
              <span>{dict.intelligence.labels.value}</span>
              <strong>{dict.intelligence.stats.value}</strong>
            </div>
            <div>
              <span>{dict.intelligence.labels.contract}</span>
              <strong>{dict.intelligence.stats.contract}</strong>
            </div>
          </div>

          <div className={styles.compat}>
            <div>
              <span>{dict.intelligence.labels.compatibility}</span>
              <strong>{dict.intelligence.stats.score}</strong>
            </div>
            <div
              className={styles.ring}
              style={{
                background: `conic-gradient(var(--color-gold) ${score * 3.6}deg, #e6ebf2 0)`,
              }}
              aria-hidden="true"
            >
              <span>{score}%</span>
            </div>
          </div>

          <p className={styles.disclaimer}>{dict.intelligence.disclaimer}</p>
        </article>
      </div>
    </section>
  );
}
