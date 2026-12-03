import Image from "next/image";
import Link from "next/link";
import type { Dictionary } from "@/i18n/dictionaries/en";
import type { Locale } from "@/config/site";
import { pageHref } from "@/lib/paths";
import { getScheduleHref, getWhatsAppHref } from "@/lib/contacts";
import styles from "./Hero.module.css";

export function Hero({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const flags = [
    { code: "BR", label: dict.hero.markets.brazil },
    { code: "AR", label: dict.hero.markets.argentina },
    { code: "MX", label: dict.hero.markets.mexico },
    { code: "US", label: dict.hero.markets.usa },
  ];

  const scheduleHref = getScheduleHref() || pageHref(locale, "contact");
  const whatsappHref =
    getWhatsAppHref(dict.quickContact.prefillClub) || pageHref(locale, "contact");

  return (
    <section className={styles.hero} aria-label="Hero">
      <div className={styles.photo}>
        <Image
          src="/images/hero-director.jpg"
          alt={dict.hero.title}
          fill
          priority
          sizes="(max-width:768px) 100vw, (max-width:1200px) 100vw, 1400px"
          className={styles.img}
        />
      </div>

      <div className={`container ${styles.content}`}>
        <p className="eyebrow">{dict.hero.eyebrow}</p>
        <h1 className={styles.title}>{dict.hero.title}</h1>
        <p className={styles.body}>{dict.hero.body}</p>

        <div className={styles.ctas}>
          <a
            href={scheduleHref}
            className="btn btn--primary btn--block"
            {...(scheduleHref.startsWith("http")
              ? { target: "_blank", rel: "noopener noreferrer" }
              : {})}
          >
            {dict.hero.ctaPrimary}
            <i className="bi bi-calendar-check" aria-hidden="true" />
          </a>
          <a
            href={whatsappHref}
            className="btn btn--secondary btn--block"
            {...(whatsappHref.startsWith("http")
              ? { target: "_blank", rel: "noopener noreferrer" }
              : {})}
          >
            {dict.hero.ctaSecondary}
            <i className="bi bi-whatsapp" aria-hidden="true" />
          </a>
          <Link href={pageHref(locale, "clubs", "recruitment")} className={styles.tertiary}>
            {dict.hero.ctaTertiary}
            <i className="bi bi-chevron-right" aria-hidden="true" />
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
