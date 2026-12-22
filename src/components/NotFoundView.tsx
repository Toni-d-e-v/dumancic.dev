import Link from "next/link";
import { DocumentTitle } from "@/components/DocumentTitle";
import { Footer } from "@/components/Footer";
import { Nav } from "@/components/Nav";
import { ui } from "@/content/ui";
import { routes, workPath, type Locale } from "@/i18n/routes";
import { getWorkCount } from "@/lib/posts";

export function NotFoundView({ locale }: { locale: Locale }) {
  const t = ui[locale];
  const links = [
    { t: t.nav.home, h: routes.home[locale] },
    { t: t.nav.services, h: routes.services[locale] },
    { t: t.nav.work, h: workPath(locale) },
    { t: t.nav.contact, h: routes.contact[locale] },
  ];
  return (
    <div style={{ background: "var(--bg)", color: "var(--ink)", minHeight: "100vh" }}>
      <DocumentTitle title={`${t.notFound.title} | dumancic.dev`} />
      <Nav workCount={getWorkCount()} locale={locale} />
      <main className="dd-section sv-main">
        <header className="sv-hero">
          <h1>{t.notFound.title}</h1>
          <p>{t.notFound.text}</p>
          <div className="sv-actions">
            {links.map((l) => (
              <Link key={l.h} href={l.h} className="sv-btn-light">
                {l.t}
              </Link>
            ))}
          </div>
        </header>
      </main>
      <Footer locale={locale} />
    </div>
  );
}
