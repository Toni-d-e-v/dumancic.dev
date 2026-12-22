/**
 * Jedini izvor istine za jezike i adrese prevedenih stranica.
 * Iz njega nastaju canonical, hreflang, sitemap, navigacija i prekidač jezika,
 * pa se nova prevedena stranica dodaje samo ovdje (i u src/content).
 */
export const locales = ["en", "hr", "de"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "en";

export const ogLocale: Record<Locale, string> = { en: "en_US", hr: "hr_HR", de: "de_DE" };
export const localeName: Record<Locale, string> = { en: "English", hr: "Hrvatski", de: "Deutsch" };

export const serviceKeys = ["custom", "web", "mobile", "ai", "erp", "blockchain", "consulting"] as const;
export type ServiceKey = (typeof serviceKeys)[number];
export type PageKey = "home" | "services" | ServiceKey | "local" | "about" | "contact";

export const routes: Record<PageKey, Record<Locale, string>> = {
  home: { en: "/", hr: "/hr", de: "/de" },
  services: { en: "/services", hr: "/hr/usluge", de: "/de/leistungen" },
  custom: { en: "/services/custom-software", hr: "/hr/razvoj-softvera", de: "/de/softwareentwicklung" },
  web: { en: "/services/web-development", hr: "/hr/izrada-web-stranica-mostar", de: "/de/webentwicklung" },
  mobile: { en: "/services/mobile-app-development", hr: "/hr/izrada-aplikacija-mostar", de: "/de/app-entwicklung" },
  ai: { en: "/services/ai-automation", hr: "/hr/ai-automatizacija", de: "/de/ki-automatisierung" },
  erp: { en: "/services/erp-integrations", hr: "/hr/erp-integracije", de: "/de/erp-integration" },
  blockchain: { en: "/services/blockchain-development", hr: "/hr/blockchain", de: "/de/blockchain-entwicklung" },
  consulting: { en: "/services/technical-consulting", hr: "/hr/tehnicko-savjetovanje", de: "/de/technische-beratung" },
  local: { en: "/software-development-mostar", hr: "/hr/softverski-studio-mostar", de: "/de/softwareentwicklung-bosnien" },
  about: { en: "/about", hr: "/hr/o-nama", de: "/de/ueber-mich" },
  contact: { en: "/contact", hr: "/hr/kontakt", de: "/de/kontakt" },
};

export const pageKeys = Object.keys(routes) as PageKey[];

export const isServiceKey = (k: string): k is ServiceKey => (serviceKeys as readonly string[]).includes(k);

/** Zadnji segment adrese → stranica, za dinamičke rute /hr/[slug], /de/[slug] i /services/[slug]. */
export function pageFromSlug(locale: Locale, slug: string): PageKey | undefined {
  const prefix = locale === "en" ? "/services/" : `/${locale}/`;
  return pageKeys.find((k) => routes[k][locale] === prefix + slug);
}

export function slugsFor(locale: Locale): string[] {
  const prefix = locale === "en" ? "/services/" : `/${locale}/`;
  return pageKeys.map((k) => routes[k][locale]).filter((p) => p.startsWith(prefix)).map((p) => p.slice(prefix.length));
}

/** Projekti postoje u svim jezicima, s istim slugom. */
const workBase: Record<Locale, string> = { en: "/work", hr: "/hr/projekti", de: "/de/projekte" };
export const workPath = (locale: Locale, slug?: string) => workBase[locale] + (slug ? `/${slug}` : "");

export const workPaths = (slug?: string): LocalePaths => Object.fromEntries(locales.map((l) => [l, workPath(l, slug)]));

/** Ista stranica u svim jezicima, za prekidač jezika. */
export type LocalePaths = Partial<Record<Locale, string>>;
