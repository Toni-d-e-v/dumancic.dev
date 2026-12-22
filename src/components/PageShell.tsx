import Link from "next/link";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { JsonLd } from "@/components/JsonLd";
import { calendarLink } from "@/content/site";
import { ui } from "@/content/ui";
import { routes, type Locale, type PageKey } from "@/i18n/routes";
import { getWorkCount } from "@/lib/posts";
import type { Crumb } from "@/lib/schema";

/** Okvir podstranice: navigacija, breadcrumb, H1 i uvod. */
export function PageShell({
  locale,
  page,
  crumbs,
  h1,
  lead,
  jsonLd,
  actions = true,
  children,
}: {
  locale: Locale;
  page: PageKey;
  crumbs: Crumb[];
  h1: string;
  lead: string;
  jsonLd: unknown;
  actions?: boolean;
  children: React.ReactNode;
}) {
  const t = ui[locale];
  return (
    <div style={{ background: "var(--bg)", color: "var(--ink)", minHeight: "100vh" }}>
      <JsonLd data={jsonLd} />
      <Nav workCount={getWorkCount()} locale={locale} page={page} />
      <main className="dd-section sv-main">
        <Breadcrumbs crumbs={crumbs} />
        <header className="sv-hero">
          <h1>{h1}</h1>
          <p>{lead}</p>
          {actions && (
            <div className="sv-actions">
              <Link href={routes.contact[locale]} className="pj-end-primary dd-btn-accent">
                {t.service.ctaTitle}
              </Link>
              <a href={calendarLink} target="_blank" rel="noopener noreferrer" className="sv-btn-light">
                {t.service.ctaCall}
              </a>
            </div>
          )}
        </header>
        {children}
      </main>
      <Footer locale={locale} />
    </div>
  );
}

export function Breadcrumbs({ crumbs }: { crumbs: Crumb[] }) {
  return (
    <nav className="sv-crumbs" aria-label="Breadcrumb">
      <ol>
        {crumbs.map((c, i) => (
          <li key={c.path}>
            {i < crumbs.length - 1 ? <Link href={c.path}>{c.name}</Link> : <span aria-current="page">{c.name}</span>}
          </li>
        ))}
      </ol>
    </nav>
  );
}

export function EndCta({ locale }: { locale: Locale }) {
  const t = ui[locale].service;
  return (
    <section className="pj-end" aria-label={t.ctaTitle}>
      <div>
        <p className="pj-end-eyebrow">
          <span>+</span> {t.ctaEyebrow}
        </p>
        <h2>{t.ctaTitle}</h2>
        <p className="pj-end-copy">{t.ctaText}</p>
      </div>
      <div className="pj-end-actions">
        <a href={calendarLink} target="_blank" rel="noopener noreferrer" className="pj-end-primary dd-btn-accent">
          {t.ctaCall}
        </a>
        <Link href={routes.contact[locale]} className="pj-end-secondary">
          {t.ctaWrite}
        </Link>
      </div>
    </section>
  );
}
