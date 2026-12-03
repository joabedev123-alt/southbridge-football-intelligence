import Link from "next/link";
import type { Dictionary } from "@/i18n/dictionaries/en";
import type { Locale } from "@/config/site";
import { siteConfig } from "@/config/site";
import { legalHref, navPages, pageHref } from "@/lib/paths";
import { LanguageSwitcher } from "./LanguageSwitcher";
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
          {siteConfig.provisionalName ? (
            <p className={styles.note}>{dict.footer.provisional}</p>
          ) : null}
        </div>

        <div>
          <h2>{dict.footer.nav}</h2>
          <nav className={styles.links}>
            {navPages.map((key) => (
              <Link key={key} href={pageHref(locale, key)}>
                {dict.nav[key]}
              </Link>
            ))}
          </nav>
        </div>

        <div>
          <h2>{dict.footer.languages}</h2>
          <LanguageSwitcher
            locale={locale}
            ariaLabel={dict.nav.language}
            className={styles.langSwitch}
            linkClassName={styles.langLink}
            flagClassName={styles.flag}
            currentClassName={styles.langCurrent}
          />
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
        <a
          href="https://camaly.com.br/"
          target="_blank"
          rel="noopener noreferrer"
          className={styles.credit}
        >
          Produzida com <span aria-hidden="true">💚</span> por <strong>CAMALY</strong>
        </a>
      </div>
    </footer>
  );
}
