import type { Metadata, Viewport } from "next";
import { Analytics } from "@vercel/analytics/next";
import { Hanken_Grotesk, Space_Mono } from "next/font/google";
import "@/app/globals.css";
import IntroSplash from "@/components/IntroSplash";
import FloatingCTA from "@/components/FloatingCTA";
import { ClickTracker } from "@/components/ClickTracker";
import { SITE_URL, isIndexableDeploy } from "@/lib/seo";
import { languageScript } from "@/i18n/remember";
import { homeText } from "@/content/home";
import { ui } from "@/content/ui";
import { pageKeys, routes, type Locale } from "@/i18n/routes";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#0e0e0e",
};

const hanken = Hanken_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-hanken",
  display: "swap",
});

const spaceMono = Space_Mono({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-mono",
  display: "swap",
});

const google = process.env.GOOGLE_SITE_VERIFICATION;
const bing = process.env.BING_SITE_VERIFICATION;

/** Zadani metapodaci jezika. Svaka stranica postavlja svoj naslov, opis i canonical. */
export const rootMetadata = (locale: Locale): Metadata => ({
  metadataBase: new URL(SITE_URL),
  title: { default: homeText[locale].title, template: "%s | dumancic.dev" },
  description: homeText[locale].description,
  ...(isIndexableDeploy ? {} : { robots: { index: false, follow: false } }),
  ...(google || bing
    ? { verification: { ...(google ? { google } : {}), ...(bing ? { other: { "msvalidate.01": bing } } : {}) } }
    : {}),
});

/**
 * Stranice na koje se dolazi iz tražilice ne puštaju uvodnu špicu: posjetitelj
 * je došao po odgovor. Naslovnice, projekti i O nama je zadržavaju.
 */
const noIntroPaths = JSON.stringify(
  pageKeys.filter((k) => k !== "home" && k !== "about").flatMap((k) => Object.values(routes[k])),
);

export function RootShell({ locale, children }: { locale: Locale; children: React.ReactNode }) {
  return (
    <html lang={locale} className={`${hanken.variable} ${spaceMono.variable}`}>
      <body>
        {locale === "en" && <script dangerouslySetInnerHTML={{ __html: languageScript }} />}
        {/* Bez JavaScripta sadržaj mora biti vidljiv iako čeka ulaznu animaciju. */}
        <noscript>
          <style>{`.dd-reveal{opacity:1!important;transform:none!important}`}</style>
        </noscript>
        {/* Špica ide jednom po sesiji; odluka pada prije prvog paint-a da
            stranica ne bljesne ispod nje. ?intro u URL-u ju vrati. */}
        <script
          dangerouslySetInnerHTML={{
            __html: `try{if(!window.__ddMoving&&${noIntroPaths}.indexOf(location.pathname)<0&&(location.search.indexOf('intro')>-1||!sessionStorage.getItem('dd-intro'))){sessionStorage.setItem('dd-intro','1');var s=document.createElement('style');s.id='dd-intro-on';s.textContent='body .dd-intro{display:grid}html{overflow:hidden}';document.head.appendChild(s)}}catch(e){}`,
          }}
        />
        <IntroSplash />
        {children}
        <FloatingCTA t={ui[locale].fcta} />
        <ClickTracker />
        <Analytics />
      </body>
    </html>
  );
}
