import { person, social } from "@/content/site";

// Adresa na kojoj stranica stvarno odgovara 200. Vercel trenutno vodi
// dumancic.dev → www.dumancic.dev, pa canonical mora biti www; ako se
// primarna domena u Vercelu prebaci na dumancic.dev, mijenja se samo ovo.
export const SITE_URL = "https://www.dumancic.dev";

export const absoluteUrl = (path: string) => new URL(path, SITE_URL).toString();

export const homeJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: "dumancic.dev",
      inLanguage: "en",
      publisher: { "@id": `${SITE_URL}/#person` },
    },
    {
      "@type": "Person",
      "@id": `${SITE_URL}/#person`,
      name: person.name,
      url: SITE_URL,
      image: absoluteUrl(person.avatar),
      jobTitle: "Web3 & Full-Stack Developer",
      worksFor: { "@type": "Organization", name: "dumancic.dev", url: SITE_URL },
      address: { "@type": "PostalAddress", addressLocality: "Mostar", addressCountry: "BA" },
      sameAs: [social.github, social.linkedin, social.x],
    },
  ],
};
