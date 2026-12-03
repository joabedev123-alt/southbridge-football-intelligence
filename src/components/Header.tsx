"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import type { Dictionary } from "@/i18n/dictionaries/en";
import type { Locale } from "@/config/site";
import { getActivePage, navPages, pageHref, switchLocaleHref, type PageKey } from "@/lib/paths";
import { getScheduleHref } from "@/lib/contacts";
import { localeOptions } from "@/lib/locales";
import { LangSetter } from "./LangSetter";
import styles from "./Header.module.css";

function navLabel(dict: Dictionary, key: PageKey) {
  return dict.nav[key];
}

export function Header({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const pathname = usePathname() || "/";
  const [open, setOpen] = useState(false);
  const active = getActivePage(pathname);
  const langAttr = locale === "pt" ? "pt-BR" : locale === "es" ? "es-MX" : "en";
  const scheduleHref = getScheduleHref() || pageHref(locale, "contact");

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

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
        <Link href={pageHref(locale, "home")} className={styles.brand} onClick={close}>
          <i className="bi bi-globe2" aria-hidden="true" />
          <span className={styles.brandText}>
            <span className={styles.brandName}>SOUTHBRIDGE</span>
            <span className={styles.brandSub}>FOOTBALL INTELLIGENCE</span>
          </span>
        </Link>

        <nav className={styles.desktopNav} aria-label="Primary">
          {navPages.map((key) => (
            <Link
              key={key}
              href={pageHref(locale, key)}
              aria-current={active === key ? "page" : undefined}
              className={active === key ? styles.navActive : undefined}
            >
              {navLabel(dict, key)}
            </Link>
          ))}
        </nav>

        <div className={styles.actions}>
          <div className={styles.langs} aria-label={dict.nav.language}>
            {localeOptions.map((item, index) => (
              <span key={item.code} className={styles.langItem}>
                {index > 0 ? (
                  <span className={styles.sep} aria-hidden="true">
                    |
                  </span>
                ) : null}
                <Link
                  href={switchLocaleHref(pathname, item.code)}
                  hrefLang={item.code === "pt" ? "pt-BR" : item.code === "es" ? "es-MX" : "en"}
                  aria-current={locale === item.code ? "true" : undefined}
                  aria-label={`${item.country} (${item.label})`}
                  title={item.country}
                  className={styles.langLink}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    className={styles.flag}
                    src={item.flagSrc}
                    alt=""
                    width={20}
                    height={14}
                    aria-hidden="true"
                  />
                  <span>{item.label}</span>
                </Link>
              </span>
            ))}
          </div>

          <a
            href={scheduleHref}
            className={styles.scheduleCta}
            {...(scheduleHref.startsWith("http")
              ? { target: "_blank", rel: "noopener noreferrer" }
              : {})}
          >
            {dict.quickContact.schedule}
          </a>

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

      <div id="mobile-nav" className={`${styles.panel} ${open ? styles.panelOpen : ""}`}>
        <div className={`container ${styles.panelInner}`}>
          <nav className={styles.mobileNav} aria-label="Mobile">
            {navPages.map((key) => (
              <Link
                key={key}
                href={pageHref(locale, key)}
                aria-current={active === key ? "page" : undefined}
                className={active === key ? styles.navActive : undefined}
                onClick={close}
              >
                {navLabel(dict, key)}
              </Link>
            ))}
          </nav>

          <div className={styles.mobileLangs} aria-label={dict.nav.language}>
            {localeOptions.map((item) => (
              <Link
                key={item.code}
                href={switchLocaleHref(pathname, item.code)}
                aria-current={locale === item.code ? "true" : undefined}
                aria-label={`${item.country} (${item.label})`}
                title={item.country}
                className={styles.langLink}
                onClick={close}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  className={styles.flag}
                  src={item.flagSrc}
                  alt=""
                  width={20}
                  height={14}
                  aria-hidden="true"
                />
                <span>{item.label}</span>
              </Link>
            ))}
          </div>

          <a
            href={scheduleHref}
            className={`btn btn--primary btn--block ${styles.mobileSchedule}`}
            onClick={close}
            {...(scheduleHref.startsWith("http")
              ? { target: "_blank", rel: "noopener noreferrer" }
              : {})}
          >
            {dict.hero.ctaPrimary}
          </a>
        </div>
      </div>
    </header>
  );
}
