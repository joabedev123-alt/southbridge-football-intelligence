import Image from "next/image";
import type { Dictionary } from "@/i18n/dictionaries/en";
import styles from "./Markets.module.css";

const images: Record<string, string> = {
  brazil: "/images/market-brazil.jpg",
  argentina: "/images/market-argentina.jpg",
  mexico: "/images/market-mexico.jpg",
  usa: "/images/market-usa.jpg",
};

export function Markets({ dict }: { dict: Dictionary }) {
  return (
    <section id="markets" className={`section ${styles.markets}`}>
      <div className="container">
        <p className="eyebrow">{dict.markets.eyebrow}</p>
        <h2 className="section-title">{dict.markets.title}</h2>
        <p className="section-body">{dict.markets.intro}</p>
        <p className={styles.note}>{dict.markets.europeNote}</p>

        <div className={styles.list}>
          {dict.markets.items.map((item) => (
            <article key={item.id} className={styles.card}>
              <div className={styles.thumb}>
                <Image src={images[item.id]} alt="" fill sizes="(max-width:768px) 36vw, 220px" />
              </div>
              <div className={styles.body}>
                <div className={styles.head}>
                  <span aria-hidden="true">{item.flag}</span>
                  <h3>
                    {item.name} — {item.stage}
                  </h3>
                </div>
                <p>{item.body}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
