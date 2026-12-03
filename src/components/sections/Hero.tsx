import Image from "next/image";
import Link from "next/link";
import type { Dictionary } from "@/i18n/dictionaries/en";
import type { Locale } from "@/config/site";
import { pageHref } from "@/lib/paths";
import styles from "./Hero.module.css";

export function Hero({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const flags = [
    { code: "BR", label: dict.hero.markets.brazil },
    { code: "AR", label: dict.hero.markets.argentina },
    { code: "MX", label: dict.hero.markets.mexico },
    { code: "US", label: dict.hero.markets.usa },
  ];

  return (
    <section className={styles.hero} aria-label="Hero">
      <div className={styles.photo}>
        <Image
          src="/images/hero-stadium.jpg"
          alt=""
          fill
          priority
          sizes="100vw"
          className={styles.img}
        />
      </div>

      <div className={`container ${styles.content}`}>
        <p className="eyebrow">{dict.hero.eyebrow}</p>
        <h1 className={styles.title}>{dict.hero.title}</h1>
        <p className={styles.body}>{dict.hero.body}</p>

        <div className={styles.ctas}>
          <Link
            href={pageHref(locale, "clubs", "recruitment")}
            className="btn btn--primary btn--block"
          >
            {dict.hero.ctaPrimary}
            <i className="bi bi-chevron-right" aria-hidden="true" />
          </Link>
          <Link
            href={pageHref(locale, "agents", "partnerships")}
            className="btn btn--secondary btn--block"
          >
            {dict.hero.ctaSecondary}
          </Link>
        </div>

        <div className={styles.markets}>
          {flags.map((item) => (
            <Link key={item.code} href={pageHref(locale, "markets")} className={styles.market}>
              <span className={styles.flag} aria-hidden="true">
                {item.code === "BR" && "🇧🇷"}
                {item.code === "AR" && "🇦🇷"}
                {item.code === "MX" && "🇲🇽"}
                {item.code === "US" && "🇺🇸"}
              </span>
              <span>{item.label}</span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
