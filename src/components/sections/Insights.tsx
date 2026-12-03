import Image from "next/image";
import type { Dictionary } from "@/i18n/dictionaries/en";
import styles from "./Insights.module.css";

const images: Record<string, string> = {
  br: "/images/insight-brazil.jpg",
  ar: "/images/insight-argentina.jpg",
  mx: "/images/insight-mexico.jpg",
  contracts: "/images/insight-contracts.jpg",
};

export function Insights({ dict }: { dict: Dictionary }) {
  return (
    <section className={`section ${styles.wrap}`}>
      <div className="container">
        <p className="eyebrow">{dict.insights.eyebrow}</p>
        <h2 className="section-title">{dict.insights.title}</h2>
        <p className="section-body">{dict.insights.intro}</p>

        <div className={styles.grid}>
          {dict.insights.items.map((item) => (
            <article key={item.id} className={styles.card}>
              <div className={styles.thumb}>
                <Image src={images[item.id]} alt="" fill sizes="(max-width:768px) 50vw, 280px" />
              </div>
              <h3>{item.title}</h3>
              <p>{item.body}</p>
              <span className={styles.status}>{dict.insights.status}</span>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
