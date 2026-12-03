import Link from "next/link";
import type { Dictionary } from "@/i18n/dictionaries/en";
import type { Locale } from "@/config/site";
import { siteConfig } from "@/config/site";
import { homeHref, legalHref, switchLocaleHref } from "@/lib/paths";
import styles from "./Footer.module.css";

export function Footer({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const year = new Date().getFullYear();
  const legal = [
    { slug: "privacy" as const, label: dict.footer.legalLinks.privacy },
    { slug: "terms" as const, label: dict.footer.legalLinks.terms },
    { slug: "compliance" as const, label: dict.footer.legalLinks.compliance },
    { slug: "confidentiality" as const, label: dict.footer.legalLinks.confidentiality },
    { slug: "data-protection" as const, label: dict.footer.legalLinks.data },
    { slug: "estimates" as const, label: dict.footer.legalLinks.estimates },
  ];

  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.grid}`}>
        <div>
          <div className={styles.brand}>
            <i className="bi bi-globe2" aria-hidden="true" />
            <div>
              <strong>SOUTHBRIDGE</strong>
              <span>FOOTBALL INTELLIGENCE</span>
            </div>
          </div>
          <p>{dict.footer.tagline}</p>
          {siteConfig.provisionalName ? <p className={styles.note}>{dict.footer.provisional}</p> : null}
        </div>

        <div>
          <h2>{dict.footer.nav}</h2>
          <nav className={styles.links}>
            <Link href={homeHref(locale, "about")}>{dict.nav.about}</Link>
            <Link href={homeHref(locale, "markets")}>{dict.nav.markets}</Link>
            <Link href={homeHref(locale, "clubs")}>{dict.nav.clubs}</Link>
            <Link href={homeHref(locale, "agents")}>{dict.nav.agents}</Link>
            <Link href={homeHref(locale, "insights")}>{dict.nav.insights}</Link>
            <Link href={homeHref(locale, "contact")}>{dict.nav.contact}</Link>
          </nav>
        </div>

        <div>
          <h2>{dict.footer.languages}</h2>
          <nav className={styles.links}>
            <Link href={switchLocaleHref(locale, "es")}>ES</Link>
            <Link href={switchLocaleHref(locale, "en")}>EN</Link>
            <Link href={switchLocaleHref(locale, "pt")}>PT</Link>
          </nav>
          <h2 className={styles.spaced}>{dict.footer.legal}</h2>
          <nav className={styles.links}>
            {legal.map((item) => (
              <Link key={item.slug} href={legalHref(locale, item.slug)}>
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
      </div>
      <div className={`container ${styles.copy}`}>
        <span>
          © {year} {siteConfig.brandName}. {dict.footer.rights}
        </span>
      </div>
    </footer>
  );
}
