"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { MobileMenu } from "./MobileMenu";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { calendarLink } from "@/content/site";
import { ui } from "@/content/ui";
import { routes, workPath, type Locale, type LocalePaths, type PageKey } from "@/i18n/routes";

const linkStyle: React.CSSProperties = {
  color: "#EDEAE5",
  textDecoration: "none",
  fontSize: 15,
  fontWeight: 500,
};

const badgeStyle: React.CSSProperties = {
  display: "inline-flex",
  alignItems: "center",
  justifyContent: "center",
  minWidth: 18,
  height: 18,
  padding: "0 5px",
  marginLeft: 7,
  borderRadius: 999,
  background: "#fff",
  color: "#0E0E0E",
  fontSize: 11,
  fontWeight: 700,
  lineHeight: 1,
  verticalAlign: "middle",
};

/** Poveznice izbornika, iste na desktopu i mobitelu. */
export function navLinks(locale: Locale) {
  const t = ui[locale].nav;
  const home = routes.home[locale];
  return [
    { href: routes.services[locale], label: t.services },
    { href: workPath(locale), label: t.work, work: true },
    { href: routes.about[locale], label: t.about },
    { href: `${home}#awards`, label: t.awards, section: true },
    { href: `${home}#process`, label: t.process, section: true },
    { href: `${home}#faq`, label: t.faq, section: true },
    { href: routes.contact[locale], label: t.contact },
  ];
}

export function Nav({ workCount = 0, locale = "en", page, paths }: { workCount?: number; locale?: Locale; page?: PageKey; paths?: LocalePaths }) {
  const t = ui[locale].nav;
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className={`dd-navwrap${scrolled ? " dd-navwrap--scrolled" : ""}`}>
      <nav className={`dd-nav${scrolled ? " dd-nav--scrolled" : ""}`}>
        {/* left: logo (balanced flex so center group is truly centered) */}
        <div style={{ flex: "1 1 0", display: "flex", justifyContent: "flex-start", minWidth: 0 }}>
          <Link
            href={routes.home[locale]}
            style={{ display: "flex", alignItems: "center", textDecoration: "none", color: "#fff" }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/dumancic-logo.svg" alt="dumancic.dev" className="dd-logo" />
          </Link>
        </div>

        {/* center: links */}
        <div
          className="dd-nav-links"
          style={{ alignItems: "center", justifyContent: "center", flex: "0 0 auto" }}
        >
          {navLinks(locale).map((l) => (
            <Link key={l.href} href={l.href} style={linkStyle} className={`dd-link-hover-light${l.section ? " dd-nav-section" : ""}`}>
              <span style={{ display: "inline-flex", alignItems: "center" }}>
                {l.label}
                {l.work && workCount > 0 && <span style={badgeStyle}>{workCount}</span>}
              </span>
            </Link>
          ))}
        </div>

        {/* right: actions (balanced flex) */}
        <div style={{ flex: "1 1 0", display: "flex", alignItems: "center", justifyContent: "flex-end", gap: 12 }}>
          <div className="dd-lang-desktop">
            <LanguageSwitcher locale={locale} page={page} paths={paths} label={t.language} />
          </div>
          <a
            href={calendarLink}
            target="_blank"
            rel="noopener noreferrer"
            className="dd-nav-cta dd-btn-accent"
            style={{
              background:
                "linear-gradient(180deg, color-mix(in srgb, var(--accent) 76%, #fff), var(--accent))",
              color: "#fff",
              textDecoration: "none",
              fontWeight: 600,
              fontSize: 14,
              padding: "11px 20px",
              borderRadius: 999,
              whiteSpace: "nowrap",
              boxShadow:
                "inset 0 1px 0 rgba(255,255,255,0.4), 0 6px 16px -8px rgba(232,80,46,0.8)",
            }}
          >
            {t.call}
          </a>
          <MobileMenu workCount={workCount} locale={locale} page={page} paths={paths} links={navLinks(locale)} />
        </div>
      </nav>
    </div>
  );
}
