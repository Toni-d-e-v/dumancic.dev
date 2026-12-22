import type { Metadata } from "next";
import { AboutPage } from "@/components/AboutPage";
import { ContactForm } from "@/components/ContactForm";
import { Overview } from "@/components/Overview";
import { EndCta, PageShell } from "@/components/PageShell";
import { FaqBlock, PointCards, ProofCards, Section, ServiceLinks, Steps } from "@/components/ServiceBlocks";
import { homeText } from "@/content/home";
import { aboutPage, contactPage, localPage, servicesPage } from "@/content/pages";
import { getService } from "@/content/services";
import { calendarLink, contactEmail } from "@/content/site";
import { ui } from "@/content/ui";
import { isServiceKey, routes, serviceKeys, type Locale, type PageKey, type ServiceKey } from "@/i18n/routes";
import { pageGraph, type Crumb } from "@/lib/schema";
import { pageMetadata } from "@/lib/seo";

/** Naslov i opis stranice, iz istog sadržaja koji je i vidljiv. */
function metaOf(key: PageKey, locale: Locale): { title: string; description: string } {
  if (key === "home") return homeText[locale];
  if (key === "services") return servicesPage[locale];
  if (key === "local") return localPage[locale];
  if (key === "about") return aboutPage[locale];
  if (key === "contact") return contactPage[locale];
  return getService(locale, key);
}

export function metadataFor(key: PageKey, locale: Locale): Metadata {
  const { title, description } = metaOf(key, locale);
  return pageMetadata(key, locale, { title, description });
}

function crumbsFor(key: PageKey, locale: Locale): Crumb[] {
  const t = ui[locale].nav;
  const home = { name: t.home, path: routes.home[locale] };
  const services = { name: t.services, path: routes.services[locale] };
  if (key === "services") return [home, services];
  if (isServiceKey(key)) return [home, services, { name: getService(locale, key).name, path: routes[key][locale] }];
  const name = key === "local" ? t.local : key === "about" ? t.about : t.contact;
  return [home, { name, path: routes[key][locale] }];
}

/** Zajednička polja za PageShell. */
function shell(key: PageKey, locale: Locale, services: ServiceKey[] = []) {
  const crumbs = crumbsFor(key, locale);
  return { locale, page: key, crumbs, jsonLd: pageGraph(key, locale, { ...metaOf(key, locale), crumbs, services }) };
}

function ServicePage({ locale, service }: { locale: Locale; service: ServiceKey }) {
  const s = getService(locale, service);
  const t = ui[locale].service;
  return (
    <PageShell {...shell(service, locale, [service])} h1={s.h1} lead={s.lead}>
      <Section title={s.problemsTitle}>
        <PointCards items={s.problems} />
      </Section>
      <Section title={t.capabilities}>
        <dl className="sv-list">
          {s.capabilities.map((c) => (
            <div key={c.t}>
              <dt>{c.t}</dt>
              <dd>{c.d}</dd>
            </div>
          ))}
        </dl>
      </Section>
      <Section title={t.forWho}>
        <ul className="sv-bullets">
          {s.forWho.map((x) => (
            <li key={x}>{x}</li>
          ))}
        </ul>
        <h3 className="sv-stack-title">{t.stack}</h3>
        <ul className="sv-stack">
          {s.stack.map((x) => (
            <li key={x}>{x}</li>
          ))}
        </ul>
      </Section>
      <Section title={t.proof} note={t.proofNote}>
        <ProofCards locale={locale} items={s.proof} />
      </Section>
      <Section title={t.process}>
        <Steps items={s.steps} />
      </Section>
      <FaqBlock title={t.faq} faqs={s.faqs} />
      <Section title={t.related}>
        <ServiceLinks locale={locale} keys={s.related} />
      </Section>
      <EndCta locale={locale} />
    </PageShell>
  );
}

function ServicesPage({ locale }: { locale: Locale }) {
  const p = servicesPage[locale];
  return (
    <PageShell {...shell("services", locale, [...serviceKeys])} h1={p.h1} lead={p.lead}>
      <section className="sv-sec sv-sec-first">
        <h2 className="sr-only">{ui[locale].service.all}</h2>
        <ServiceLinks locale={locale} keys={serviceKeys} />
      </section>
      <Section title={p.helpTitle}>
        <PointCards items={p.help} />
      </Section>
      <EndCta locale={locale} />
    </PageShell>
  );
}

function LocalPage({ locale }: { locale: Locale }) {
  const p = localPage[locale];
  const t = ui[locale];
  return (
    <PageShell {...shell("local", locale)} h1={p.h1} lead={p.lead}>
      <Section title={p.aboutTitle}>
        {p.about.map((x) => (
          <p key={x} className="sv-p">
            {x}
          </p>
        ))}
      </Section>
      <Section title={p.casesTitle} note={t.service.proofNote}>
        <ProofCards locale={locale} items={p.cases.map((c) => ({ slug: c.slug, title: c.t, text: c.d }))} />
      </Section>
      <Section title={p.servicesTitle}>
        <ServiceLinks locale={locale} keys={serviceKeys} />
      </Section>
      <Section title={p.remoteTitle}>
        <PointCards items={p.remote} />
      </Section>
      <FaqBlock title={t.service.faq} faqs={p.faqs} />
      <div className="sv-overview">
        <Overview locale={locale} />
      </div>
      <EndCta locale={locale} />
    </PageShell>
  );
}

function ContactPage({ locale }: { locale: Locale }) {
  const p = contactPage[locale];
  return (
    <PageShell {...shell("contact", locale)} h1={p.h1} lead={p.lead} actions={false}>
      <div className="sv-contact" id="contact">
        <ContactForm t={ui[locale].form} />
        <div>
          <h2 className="sv-h2 sv-h2-sm">{p.directTitle}</h2>
          <dl className="sv-facts sv-facts-one">
            <div>
              <dt>{p.emailK}</dt>
              <dd>
                <a href={`mailto:${contactEmail}`}>{contactEmail}</a>
              </dd>
            </div>
            <div>
              <dt>{p.callK}</dt>
              <dd>
                <a href={calendarLink} target="_blank" rel="noopener noreferrer">
                  {p.callV}
                </a>
              </dd>
            </div>
            <div>
              <dt>{p.locationK}</dt>
              <dd>{p.locationV}</dd>
            </div>
            <div>
              <dt>{p.langK}</dt>
              <dd>{p.langV}</dd>
            </div>
          </dl>
          <h2 className="sv-h2 sv-h2-sm">{p.helpTitle}</h2>
          <ul className="sv-bullets">
            {p.help.map((x) => (
              <li key={x}>{x}</li>
            ))}
          </ul>
        </div>
      </div>
    </PageShell>
  );
}

/** Svaka prevedena stranica osim naslovnice, prema ključu iz i18n/routes. */
export function renderPage(key: PageKey, locale: Locale) {
  if (isServiceKey(key)) return <ServicePage locale={locale} service={key} />;
  if (key === "services") return <ServicesPage locale={locale} />;
  if (key === "local") return <LocalPage locale={locale} />;
  if (key === "contact") return <ContactPage locale={locale} />;
  return <AboutPage locale={locale} jsonLd={shell("about", locale).jsonLd} />;
}
