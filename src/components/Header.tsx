"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import type { Dictionary } from "@/i18n/dictionaries/en";
import type { Locale } from "@/config/site";
import { homeHref, switchLocaleHref } from "@/lib/paths";
import { LangSetter } from "./LangSetter";
import styles from "./Header.module.css";

const navItems = [
  { id: "about", key: "about" as const },
  { id: "markets", key: "markets" as const },
  { id: "clubs", key: "clubs" as const },
  { id: "agents", key: "agents" as const },
  { id: "insights", key: "insights" as const },
  { id: "contact", key: "contact" as const },
];

export function Header({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const [open, setOpen] = useState(false);
  const [hash, setHash] = useState<string | undefined>(undefined);
  const langAttr = locale === "pt" ? "pt-BR" : locale === "es" ? "es-MX" : "en";

  useEffect(() => {
    const sync = () => setHash(window.location.hash.replace(/^#/, "") || undefined);
    sync();
    window.addEventListener("hashchange", sync);
    return () => window.removeEventListener("hashchange", sync);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const close = () => setOpen(false);

  return (
    <header className={styles.header}>
      <LangSetter lang={langAttr} />
      <div className={`container ${styles.inner}`}>
        <Link href={homeHref(locale)} className={styles.brand} onClick={close}>
          <i className="bi bi-globe2" aria-hidden="true" />
          <span className={styles.brandText}>
            <span className={styles.brandName}>SOUTHBRIDGE</span>
            <span className={styles.brandSub}>FOOTBALL INTELLIGENCE</span>
          </span>
        </Link>

        <div className={styles.actions}>
          <nav className={styles.desktopNav} aria-label="Primary">
            {navItems.map((item) => (
              <Link key={item.id} href={homeHref(locale, item.id)}>
                {dict.nav[item.key]}
              </Link>
            ))}
          </nav>

          <div className={styles.langs} aria-label={dict.nav.language}>
            {(["es", "en", "pt"] as Locale[]).map((code, index) => (
              <span key={code} style={{ display: "inline-flex", alignItems: "center", gap: "0.35rem" }}>
                {index > 0 ? <span className={styles.sep}>|</span> : null}
                <Link
                  href={switchLocaleHref(locale, code, hash)}
                  hrefLang={code === "pt" ? "pt-BR" : code}
                  aria-current={locale === code ? "true" : undefined}
                >
                  {code.toUpperCase()}
                </Link>
              </span>
            ))}
          </div>

          <button
            type="button"
            className={styles.menuBtn}
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? dict.nav.closeMenu : dict.nav.openMenu}
            onClick={() => setOpen((v) => !v)}
          >
            <i className={open ? "bi bi-x-lg" : "bi bi-list"} aria-hidden="true" />
          </button>
        </div>
      </div>

      <div
        id="mobile-nav"
        className={`${styles.panel} ${open ? styles.panelOpen : ""}`}
      >
        <div className="container">
          <nav aria-label="Mobile">
            <Link href={homeHref(locale)} onClick={close}>
              {dict.nav.home}
            </Link>
            {navItems.map((item) => (
              <Link key={item.id} href={homeHref(locale, item.id)} onClick={close}>
                {dict.nav[item.key]}
              </Link>
            ))}
          </nav>
          <div className={styles.mobileLangs} aria-label={dict.nav.language}>
            {(["es", "en", "pt"] as Locale[]).map((code) => (
              <Link
                key={code}
                href={switchLocaleHref(locale, code, hash)}
                aria-current={locale === code ? "true" : undefined}
                onClick={close}
              >
                {code.toUpperCase()}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </header>
  );
}
