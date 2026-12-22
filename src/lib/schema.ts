import { awards, contactEmail, person, social } from "@/content/site";
import { getServices } from "@/content/services";
import { ui } from "@/content/ui";
import { routes, serviceKeys, type Locale, type PageKey, type ServiceKey } from "@/i18n/routes";
import { SITE_URL, absoluteUrl } from "@/lib/seo";

/**
 * Stalni identifikatori entiteta. Namjerno bez www: to su imena, ne adrese za
 * dohvat, i ne smiju se mijenjati ni ako se promijeni primarna domena.
 */
export const ORG_ID = "https://dumancic.dev/#organization";
export const PERSON_ID = "https://dumancic.dev/#toni";
export const WEBSITE_ID = "https://dumancic.dev/#website";

type Node = Record<string, unknown>;
const ref = (id: string) => ({ "@id": id });

const mostar = { "@type": "PostalAddress", addressLocality: "Mostar", addressCountry: "BA" };

/**
 * Organization, a ne LocalBusiness/ProfessionalService: nema poslovnice koju
 * klijent može posjetiti, pa bi lokalni tip tvrdio nešto što nije točno.
 */
function organization(locale: Locale, withCatalog = false): Node {
  const t = ui[locale];
  return {
    "@type": "Organization",
    "@id": ORG_ID,
    name: "dumancic.dev",
    alternateName: ["Dumancic.dev", "Toni Dumančić — dumancic.dev"],
    url: SITE_URL,
    logo: { "@type": "ImageObject", url: absoluteUrl("/icon.png"), width: 512, height: 512 },
    image: absoluteUrl(`/images/og/og-${locale}.jpg`),
    description: t.overview.what,
    founder: ref(PERSON_ID),
    foundingDate: "2024",
    email: contactEmail,
    address: mostar,
    areaServed: [
      { "@type": "Country", name: "Bosnia and Herzegovina" },
      { "@type": "Country", name: "Croatia" },
      { "@type": "Country", name: "Germany" },
      "Worldwide",
    ],
    knowsAbout: getServices(locale).map((s) => s.name),
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "sales",
      email: contactEmail,
      url: absoluteUrl(routes.contact[locale]),
      availableLanguage: ["en", "hr", "bs"],
    },
    ...(withCatalog
      ? {
          hasOfferCatalog: {
            "@type": "OfferCatalog",
            name: t.nav.services,
            itemListElement: serviceKeys.map((k) => ({ "@type": "Offer", itemOffered: ref(serviceId(k, locale)) })),
          },
        }
      : {}),
  };
}

function founder(locale: Locale): Node {
  return {
    "@type": "Person",
    "@id": PERSON_ID,
    name: person.name,
    alternateName: "Toni Dumancic",
    url: absoluteUrl(routes.about[locale]),
    image: absoluteUrl(person.avatar),
    jobTitle: ui[locale].jobTitle,
    worksFor: ref(ORG_ID),
    address: mostar,
    knowsLanguage: ["en", "hr", "bs"],
    knowsAbout: ["Software development", "TypeScript", "Next.js", "React", "Node.js", "Python", "Rust", "Solidity", "Solana", "Docker", "PostgreSQL"],
    memberOf: { "@type": "Organization", name: "Superteam Balkan" },
    award: awards.map((a) => `${a.place} — ${a.title} (${a.meta})`),
    sameAs: [social.github, social.linkedin, social.x],
  };
}

const website: Node = {
  "@type": "WebSite",
  "@id": WEBSITE_ID,
  url: SITE_URL,
  name: "dumancic.dev",
  inLanguage: ["en", "hr", "de"],
  publisher: ref(ORG_ID),
};

export type Crumb = { name: string; path: string };

export function breadcrumbNode(crumbs: Crumb[]): Node {
  return {
    "@type": "BreadcrumbList",
    "@id": `${absoluteUrl(crumbs[crumbs.length - 1].path)}#breadcrumb`,
    itemListElement: crumbs.map((c, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: c.name,
      item: absoluteUrl(c.path),
    })),
  };
}

const serviceId = (k: ServiceKey, locale: Locale) => `${absoluteUrl(routes[k][locale])}#service`;

function serviceNode(k: ServiceKey, locale: Locale): Node {
  const s = getServices(locale).find((x) => x.key === k)!;
  return {
    "@type": "Service",
    "@id": serviceId(k, locale),
    name: s.name,
    serviceType: s.name,
    description: s.description,
    url: absoluteUrl(routes[k][locale]),
    provider: ref(ORG_ID),
    areaServed: ["Bosnia and Herzegovina", "Croatia", "Germany", "Worldwide"],
  };
}

const graph = (nodes: Node[]) => ({ "@context": "https://schema.org", "@graph": nodes });

/** Graf prevedene stranice: organizacija, osnivač, web, sama stranica i ono što opisuje. */
export function pageGraph(
  key: PageKey,
  locale: Locale,
  { title, description, crumbs, services = [] }: { title: string; description: string; crumbs?: Crumb[]; services?: ServiceKey[] },
) {
  const url = absoluteUrl(routes[key][locale]);
  const type = key === "about" ? "ProfilePage" : key === "contact" ? "ContactPage" : key === "services" ? "CollectionPage" : "WebPage";
  return graph([
    organization(locale, services.length === serviceKeys.length),
    founder(locale),
    website,
    {
      "@type": type,
      "@id": `${url}#webpage`,
      url,
      name: title,
      description,
      inLanguage: locale,
      isPartOf: ref(WEBSITE_ID),
      about: ref(services.length === 1 ? serviceId(services[0], locale) : ORG_ID),
      ...(key === "about" ? { mainEntity: ref(PERSON_ID) } : {}),
      ...(crumbs ? { breadcrumb: ref(`${url}#breadcrumb`) } : {}),
    },
    ...(crumbs ? [breadcrumbNode(crumbs)] : []),
    ...services.map((k) => serviceNode(k, locale)),
  ]);
}

/** Studija slučaja ili članak. `code` je javni repozitorij, kad postoji. */
export function articleGraph(a: {
  path: string;
  title: string;
  description: string;
  published?: string;
  modified?: string;
  image?: string;
  crumbs: Crumb[];
  code?: { name: string; url: string };
}, locale: Locale = "en") {
  const url = absoluteUrl(a.path);
  return graph([
    organization(locale),
    founder(locale),
    website,
    {
      "@type": "Article",
      "@id": `${url}#article`,
      headline: a.title,
      description: a.description,
      url,
      mainEntityOfPage: url,
      inLanguage: locale,
      ...(a.published ? { datePublished: a.published } : {}),
      ...(a.modified ? { dateModified: a.modified } : {}),
      ...(a.image ? { image: absoluteUrl(a.image) } : {}),
      author: ref(PERSON_ID),
      publisher: ref(ORG_ID),
      isPartOf: ref(WEBSITE_ID),
      breadcrumb: ref(`${url}#breadcrumb`),
      ...(a.code
        ? { about: { "@type": "SoftwareSourceCode", name: a.code.name, codeRepository: a.code.url, author: ref(PERSON_ID) } }
        : {}),
    },
    breadcrumbNode(a.crumbs),
  ]);
}

/** Popis studija slučaja ili članaka. */
export function collectionGraph(c: { path: string; title: string; description: string; crumbs: Crumb[]; items: Crumb[] }, locale: Locale = "en") {
  const url = absoluteUrl(c.path);
  return graph([
    organization(locale),
    founder(locale),
    website,
    {
      "@type": "CollectionPage",
      "@id": `${url}#webpage`,
      url,
      name: c.title,
      description: c.description,
      inLanguage: locale,
      isPartOf: ref(WEBSITE_ID),
      breadcrumb: ref(`${url}#breadcrumb`),
      mainEntity: {
        "@type": "ItemList",
        numberOfItems: c.items.length,
        itemListElement: c.items.map((x, i) => ({ "@type": "ListItem", position: i + 1, name: x.name, url: absoluteUrl(x.path) })),
      },
    },
    breadcrumbNode(c.crumbs),
  ]);
}
