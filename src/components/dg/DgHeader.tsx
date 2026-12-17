"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import type { Dictionary } from "@/i18n/dictionaries";
import { locales, localizeHref, switchLocalePath, type Locale } from "@/i18n/config";

const languageNames: Record<Locale, string> = { ko: "KO", en: "EN", zh: "中文", ja: "日本語" };

/** 담결 레퍼런스 헤더. 스크롤하면 낮아지고, 1024px 이하에서는 메뉴 버튼으로 연다. */
export function DgHeader({
  locale,
  labels,
  site,
  categories,
}: {
  locale: Locale;
  labels: Dictionary["dg"]["labels"];
  site: Dictionary["site"];
  categories: Dictionary["categories"];
}) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const home = localizeHref(locale, "/");
  const items = [
    { label: labels.about, href: localizeHref(locale, "/about") },
    { label: labels.doctors, href: localizeHref(locale, "/about/doctors") },
    ...categories.slice(0, 3).map((category) => ({ label: category.name, href: localizeHref(locale, category.href) })),
    { label: labels.reviews, href: `${home}#reviews` },
    { label: labels.visit, href: `${home}#visit` },
  ];

  return (
    <header className={`header${scrolled ? " is-scrolled" : ""}${open ? " is-open" : ""}`}>
      <div className="container">
        <Link className="logo" href={home}>
          {site.name} <small>LIAN</small>
        </Link>
        <nav className="gnb" aria-label={labels.mainNav}>
          {items.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={pathname === item.href ? "page" : undefined}
              onClick={() => setOpen(false)}
            >
              {item.label}
            </Link>
          ))}
          <span className="lang lang--menu" aria-label={labels.language}>
            {locales.map((code) => (
              <Link key={code} href={switchLocalePath(pathname, code)} hrefLang={code} aria-current={code === locale ? "true" : undefined}>
                {languageNames[code]}
              </Link>
            ))}
          </span>
        </nav>
        <div className="header-cta">
          <span className="lang" aria-label={labels.language}>
            {locales.map((code) => (
              <Link key={code} href={switchLocalePath(pathname, code)} hrefLang={code} aria-current={code === locale ? "true" : undefined}>
                {languageNames[code]}
              </Link>
            ))}
          </span>
          <a className="header-tel" href={site.phoneHref}>{site.phone}</a>
          <a className="btn btn--primary btn--sm" href={`${home}#consult`}>{labels.consult}</a>
        </div>
        <button
          className="menu-btn"
          type="button"
          aria-label={open ? labels.closeMenu : labels.openMenu}
          aria-expanded={open}
          onClick={() => setOpen((value) => !value)}
        >
          <span></span><span></span><span></span>
        </button>
      </div>
    </header>
  );
}
