import type { Metadata } from "next";
import { defaultLocale, locales, ogLocale, routes, workPath, type Locale, type PageKey } from "@/i18n/routes";

// Adresa na kojoj stranica stvarno odgovara 200. Vercel trenutno vodi
// dumancic.dev → www.dumancic.dev, pa canonical mora biti www; ako se
// primarna domena u Vercelu prebaci na dumancic.dev, mijenja se samo ovo.
export const SITE_URL = "https://www.dumancic.dev";

export const absoluteUrl = (path: string) =>
  path === "/" ? SITE_URL : new URL(path, SITE_URL).toString();

/** Vercel preview i development deployi se ne smiju indeksirati. */
export const isIndexableDeploy = !process.env.VERCEL_ENV || process.env.VERCEL_ENV === "production";

/** hreflang skup jedne stranice: svi jezici + x-default (engleski). */
export function languageAlternates(key: PageKey): Record<string, string> {
  return {
    ...Object.fromEntries(locales.map((l) => [l, absoluteUrl(routes[key][l])])),
    "x-default": absoluteUrl(routes[key][defaultLocale]),
  };
}

/** hreflang popisa projekata ili jednog projekta. */
export function workAlternates(slug?: string): Record<string, string> {
  return {
    ...Object.fromEntries(locales.map((l) => [l, absoluteUrl(workPath(l, slug))])),
    "x-default": absoluteUrl(workPath(defaultLocale, slug)),
  };
}

export const ogImage = (locale: Locale) => ({
  url: `/images/og/og-${locale}.jpg`,
  width: 1200,
  height: 630,
  alt: "dumancic.dev — Toni Dumančić, Mostar",
});

/** Metapodaci prevedene stranice: canonical, hreflang, Open Graph i X kartica. */
export function pageMetadata(
  key: PageKey,
  locale: Locale,
  { title, description }: { title: string; description: string },
): Metadata {
  const path = routes[key][locale];
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: absoluteUrl(path), languages: languageAlternates(key) },
    openGraph: {
      type: "website",
      url: absoluteUrl(path),
      siteName: "dumancic.dev",
      title,
      description,
      locale: ogLocale[locale],
      alternateLocale: locales.filter((l) => l !== locale).map((l) => ogLocale[l]),
      images: [ogImage(locale)],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      creator: "@toni__dev",
      images: [ogImage(locale).url],
    },
  };
}
