import Link from "next/link";
import type { Dictionary } from "@/i18n/dictionaries/en";
import type { Locale } from "@/config/site";
import { pageHref, type PageKey } from "@/lib/paths";
import styles from "./HomeHighlights.module.css";

const items: Array<{
  page: Exclude<PageKey, "home">;
  eyebrow: (d: Dictionary) => string;
  title: (d: Dictionary) => string;
  body: (d: Dictionary) => string;
  icon: string;
}> = [
  {
    page: "about",
    eyebrow: (d) => d.about.eyebrow,
    title: (d) => d.about.title,
    body: (d) => d.about.p1,
    icon: "bi-building",
  },
  {
    page: "markets",
    eyebrow: (d) => d.markets.eyebrow,
    title: (d) => d.markets.title,
    body: (d) => d.markets.intro,
    icon: "bi-globe-americas",
  },
  {
    page: "clubs",
    eyebrow: (d) => d.clubs.eyebrow,
    title: (d) => d.clubs.title,
    body: (d) => d.clubs.body,
    icon: "bi-shield-check",
  },
  {
    page: "agents",
    eyebrow: (d) => d.agents.eyebrow,
    title: (d) => d.agents.title,
    body: (d) => d.agents.body,
    icon: "bi-people",
  },
  {
    page: "insights",
    eyebrow: (d) => d.insights.eyebrow,
    title: (d) => d.insights.title,
    body: (d) => d.insights.intro,
    icon: "bi-graph-up-arrow",
  },
  {
    page: "contact",
    eyebrow: (d) => d.contact.eyebrow,
    title: (d) => d.contact.title,
    body: (d) => d.contact.body,
    icon: "bi-chat-dots",
  },
];

export function HomeHighlights({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  return (
    <section className={`section ${styles.wrap}`}>
      <div className="container">
        <div className={styles.grid}>
          {items.map((item) => (
            <Link key={item.page} href={pageHref(locale, item.page)} className={styles.card}>
              <i className={`bi ${item.icon}`} aria-hidden="true" />
              <p className={styles.eyebrow}>{item.eyebrow(dict)}</p>
              <h2>{item.title(dict)}</h2>
              <p>{item.body(dict)}</p>
              <span className={styles.more}>
                {dict.nav[item.page]}
                <i className="bi bi-arrow-right" aria-hidden="true" />
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
