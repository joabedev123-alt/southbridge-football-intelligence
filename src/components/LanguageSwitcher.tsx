"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { Locale } from "@/config/site";
import { switchLocaleHref } from "@/lib/paths";
import { localeOptions } from "@/lib/locales";

export function LanguageSwitcher({
  locale,
  ariaLabel,
  className,
  linkClassName,
  flagClassName,
  currentClassName,
}: {
  locale: Locale;
  ariaLabel: string;
  className?: string;
  linkClassName?: string;
  flagClassName?: string;
  currentClassName?: string;
}) {
  const pathname = usePathname() || "/";

  return (
    <div className={className} aria-label={ariaLabel}>
      {localeOptions.map((item) => (
        <Link
          key={item.code}
          href={switchLocaleHref(pathname, item.code)}
          hrefLang={item.code === "pt" ? "pt-BR" : item.code === "es" ? "es-MX" : "en"}
          aria-current={locale === item.code ? "true" : undefined}
          aria-label={`${item.country} (${item.label})`}
          title={item.country}
          className={`${linkClassName || ""} ${
            locale === item.code && currentClassName ? currentClassName : ""
          }`.trim()}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            className={flagClassName}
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
  );
}
