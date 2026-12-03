import Image from "next/image";
import type { Dictionary } from "@/i18n/dictionaries/en";
import type { Locale } from "@/config/site";
import { insightArticles } from "@/content/insights";
import styles from "./Insights.module.css";

function formatDate(value: string | undefined, locale: Locale) {
  if (!value) return "";
  const date = new Date(`${value}T00:00:00`);
  const tag = locale === "es" ? "es-MX" : locale === "pt" ? "pt-BR" : "en-US";
  return new Intl.DateTimeFormat(tag, {
    year: "numeric",
    month: "short",
    day: "numeric",
  }).format(date);
}

export function Insights({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  return (
    <section className={`section ${styles.wrap}`}>
      <div className="container">
        <p className="eyebrow">{dict.insights.eyebrow}</p>
        <h2 className="section-title">{dict.insights.title}</h2>
        <p className="section-body">{dict.insights.intro}</p>

        <div className={styles.grid}>
          {dict.insights.items.map((item) => {
            const meta = insightArticles.find((article) => article.id === item.id);
            const content = (
              <>
                <div className={styles.thumb}>
                  <Image
                    src={meta?.image || `/images/insight-${item.id}.jpg`}
                    alt=""
                    fill
                    sizes="(max-width:768px) 100vw, 280px"
                  />
                </div>
                <h3>{item.title}</h3>
                <p>{item.body}</p>
                {(meta?.date || meta?.source) && (
                  <span className={styles.meta}>
                    {[formatDate(meta.date, locale), meta.source].filter(Boolean).join(" · ")}
                  </span>
                )}
              </>
            );

            if (meta?.href) {
              return (
                <a
                  key={item.id}
                  className={styles.card}
                  href={meta.href}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {content}
                </a>
              );
            }

            return (
              <article key={item.id} className={styles.card}>
                {content}
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
