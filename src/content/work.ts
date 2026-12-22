import type { Locale } from "@/i18n/routes";

export type WorkText = {
  title: string; description: string; crumb: string; eyebrow: string; h1: string;
  all: string; industry: string; clear: string; read: string; filterType: string; filterIndustry: string;
  empty: (label: string) => string; showAll: string;
  outcome: string; role: string; type: string; year: string; team: string; facts: string;
  source: string; live: string; shot: string; related: string;
  endEyebrow: string; endTitle: string; endText: string; endCall: string; endWrite: string; next: (label: string) => string;
  /** Prijevodi sekcija, industrija i oznaka; što nedostaje ostaje kao u izvorniku. */
  sections: Record<string, { label: string; title: string; blurb?: string }>;
  terms: Record<string, string>;
};

const en: WorkText = {
  title: "Projects: SaaS, Web Apps, ERP, AI and Web3 | dumancic.dev",
  description:
    "Case studies by Toni Dumančić: SaaS products, websites for hotels and organisations in Mostar, Sage 100 integrations, AI tools and Solana programs.",
  crumb: "Work", eyebrow: "Selected work", h1: "Products I've designed & shipped",
  all: "All", industry: "Industry", clear: "Clear", read: "Read case study",
  filterType: "Filter projects by type", filterIndustry: "Filter projects by industry",
  empty: (l) => `No ${l} projects in this section yet.`, showAll: "Show all sections",
  outcome: "Outcome", role: "Role", type: "Type", year: "Year", team: "Team", facts: "Key facts",
  source: "View source", live: "Visit live", shot: "screenshot", related: "Related services",
  endEyebrow: "Next step", endTitle: "Building something similar?",
  endText: "Tell me what you're working on. After a short call you get a written scope, timeline and price.",
  endCall: "Book a call", endWrite: "Send a brief", next: (l) => `Next in ${l}`,
  sections: {}, terms: {},
};

const hr: WorkText = {
  title: "Projekti: web stranice, aplikacije, ERP i AI | dumancic.dev",
  description:
    "Projekti Tonija Dumančića: SaaS proizvodi, web stranice za hotele i udruge iz Mostara, integracije sa Sage 100, AI alati i Solana programi.",
  crumb: "Projekti", eyebrow: "Odabrani projekti", h1: "Proizvodi koje sam osmislio i izradio",
  all: "Sve", industry: "Područje", clear: "Poništi", read: "Pogledajte projekt",
  filterType: "Filtriraj projekte po vrsti", filterIndustry: "Filtriraj projekte po području",
  empty: (l) => `U ovoj sekciji još nema projekata za područje ${l}.`, showAll: "Prikaži sve sekcije",
  outcome: "Ishod", role: "Uloga", type: "Vrsta", year: "Godina", team: "Tim", facts: "Ključne činjenice",
  source: "Izvorni kod", live: "Otvori stranicu", shot: "snimka zaslona", related: "Povezane usluge",
  endEyebrow: "Sljedeći korak", endTitle: "Trebate nešto slično?",
  endText: "Napišite na čemu radite. Nakon kratkog razgovora dobivate pisani opseg, rok i cijenu.",
  endCall: "Dogovorite poziv", endWrite: "Pošaljite upit", next: (l) => `Sljedeći projekt · ${l}`,
  sections: {
    products: { label: "Proizvodi", title: "Proizvodi", blurb: "Platforme i aplikacije koje sam osmislio, izradio i vodim." },
    "open-source": { label: "Otvoreni kod", title: "Otvoreni kod i istraživanje", blurb: "Protokoli, alati za programere i studije s javno dostupnim kodom." },
    websites: { label: "Web stranice", title: "Web stranice", blurb: "Stranice za hotele, župe, udruge, trgovine i autore." },
    "client-work": { label: "Za klijente", title: "Integracije za klijente", blurb: "Poslovni sustavi za tvrtke u Njemačkoj. Klijenti su povjerljivi, pa su imena i podaci zamućeni." },
    more: { label: "Ostalo", title: "Ostalo" },
  },
  terms: {
    "Business ops": "Poslovanje", Community: "Zajednica", Hospitality: "Ugostiteljstvo", "Sports & fitness": "Sport i fitness",
    Media: "Mediji", Energy: "Energetika", "Open Source": "Otvoreni kod", "Client work": "Za klijenta", Website: "Web stranica",
  },
};

const de: WorkText = {
  title: "Projekte: Web, Apps, Sage 100, KI und Web3 | dumancic.dev",
  description:
    "Projekte von Toni Dumančić: Sage-100-Schnittstellen für Unternehmen in Deutschland, SaaS-Produkte, Websites, KI-Werkzeuge und Solana-Programme.",
  crumb: "Projekte", eyebrow: "Ausgewählte Projekte", h1: "Produkte, die ich entworfen und umgesetzt habe",
  all: "Alle", industry: "Bereich", clear: "Zurücksetzen", read: "Projekt ansehen",
  filterType: "Projekte nach Art filtern", filterIndustry: "Projekte nach Bereich filtern",
  empty: (l) => `In diesem Abschnitt gibt es noch keine Projekte im Bereich ${l}.`, showAll: "Alle Abschnitte zeigen",
  outcome: "Ergebnis", role: "Rolle", type: "Art", year: "Jahr", team: "Team", facts: "Wichtige Fakten",
  source: "Quellcode ansehen", live: "Website öffnen", shot: "Screenshot", related: "Passende Leistungen",
  endEyebrow: "Nächster Schritt", endTitle: "Planen Sie etwas Ähnliches?",
  endText: "Beschreiben Sie kurz Ihr Vorhaben. Nach einem Erstgespräch erhalten Sie Umfang, Zeitplan und Preis schriftlich.",
  endCall: "Gespräch buchen", endWrite: "Anfrage senden", next: (l) => `Nächstes Projekt · ${l}`,
  sections: {
    products: { label: "Produkte", title: "Produkte", blurb: "Plattformen und Apps, die ich entworfen und gebaut habe und betreibe." },
    "open-source": { label: "Open Source", title: "Open Source und Forschung", blurb: "Protokolle, Entwicklerwerkzeuge und Studien mit öffentlichem Code." },
    websites: { label: "Websites", title: "Websites", blurb: "Websites für Hotels, Pfarreien, Vereine, Shops und Kreative." },
    "client-work": { label: "Kundenprojekte", title: "Integrationen für Kunden", blurb: "Interne Systeme für Unternehmen in Deutschland. Die Kunden sind vertraulich, Namen und Daten daher unkenntlich gemacht." },
    more: { label: "Weitere", title: "Weitere" },
  },
  terms: {
    AI: "KI", "Business ops": "Geschäftsprozesse", Hospitality: "Gastgewerbe", "Sports & fitness": "Sport und Fitness",
    Media: "Medien", Energy: "Energie", "Client work": "Kundenprojekt",
  },
};

export const workText: Record<Locale, WorkText> = { en, hr, de };
