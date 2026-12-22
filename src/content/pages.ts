import type { Locale } from "@/i18n/routes";
import type { Faq, Point } from "@/content/services/types";

type Meta = { title: string; description: string; h1: string; lead: string };

/* ---------- popis usluga ---------- */
export const servicesPage: Record<Locale, Meta & { helpTitle: string; help: Point[] }> = {
  en: {
    title: "Software Development Services | dumancic.dev",
    description: "Custom software, web and mobile apps, AI automation, ERP integrations, blockchain and technical consulting from an independent studio in Mostar.",
    h1: "Services",
    lead: "Seven areas, one developer responsible for the result. Every page explains when the service makes sense, how the work runs and which projects back it up.",
    helpTitle: "Not sure where your project belongs?",
    help: [
      { t: "You have a process that eats hours", d: "Start with AI automation if it involves reading and sorting, or custom software if it involves rules and records." },
      { t: "Two systems don't talk to each other", d: "That's an integration. The ERP page covers shops, prices and invoices." },
      { t: "You want something your customers will use", d: "Compare web development and mobile apps. The mobile page explains when an app is worth it." },
    ],
  },
  hr: {
    title: "Usluge: razvoj softvera, web, aplikacije i AI | dumancic.dev",
    description: "IT usluge iz Mostara: softver po mjeri, web stranice, mobilne aplikacije, AI automatizacija, ERP integracije, blockchain i tehničko savjetovanje.",
    h1: "Usluge",
    lead: "Sedam područja i jedan programer odgovoran za rezultat. Svaka stranica objašnjava kada usluga ima smisla, kako teče posao i koji projekti iza nje stoje.",
    helpTitle: "Niste sigurni kamo spada vaš projekt?",
    help: [
      { t: "Jedan posao svaki tjedan troši sate", d: "Ako se nešto čita i razvrstava, krenite od AI automatizacije. Ako se vode evidencije i pravila, treba vam softver po mjeri." },
      { t: "Dva sustava ne razgovaraju", d: "To je integracija. Stranica o ERP-u pokriva web shopove, cijene i fakture." },
      { t: "Želite nešto za svoje kupce", d: "Usporedite web stranice i mobilne aplikacije. Na stranici o aplikacijama piše kada se aplikacija isplati." },
    ],
  },
  de: {
    title: "Leistungen: Software, Web, Apps, KI und ERP | dumancic.dev",
    description: "Individuelle Software, Web- und App-Entwicklung, KI-Automatisierung, ERP-Schnittstellen, Blockchain und technische Beratung von einem unabhängigen Studio.",
    h1: "Leistungen",
    lead: "Sieben Bereiche, ein verantwortlicher Entwickler. Jede Seite erklärt, wann die Leistung sinnvoll ist, wie die Arbeit abläuft und welche Projekte dahinterstehen.",
    helpTitle: "Unsicher, wo Ihr Projekt hingehört?",
    help: [
      { t: "Ein Ablauf kostet jede Woche Stunden", d: "Geht es um Lesen und Sortieren, beginnen Sie bei der KI-Automatisierung. Geht es um Regeln und Datensätze, bei individueller Software." },
      { t: "Zwei Systeme sprechen nicht miteinander", d: "Das ist eine Schnittstelle. Die ERP-Seite behandelt Shops, Preise und Rechnungen." },
      { t: "Ihre Kunden sollen damit arbeiten", d: "Vergleichen Sie Webentwicklung und App-Entwicklung. Dort steht auch, wann sich eine App lohnt." },
    ],
  },
};

/* ---------- lokalna stranica ---------- */
export type LocalPage = Meta & {
  aboutTitle: string;
  about: string[];
  casesTitle: string;
  cases: { t: string; d: string; slug: string }[];
  servicesTitle: string;
  remoteTitle: string;
  remote: Point[];
  faqs: Faq[];
};

export const localPage: Record<Locale, LocalPage> = {
  en: {
    title: "Software Developer in Mostar for Local & Remote Clients | dumancic.dev",
    description:
      "An independent software studio in Mostar, Bosnia and Herzegovina. See what has been built for local hotels, restaurants and organisations, and how remote projects work.",
    h1: "An independent software studio in Mostar",
    lead: "dumancic.dev is Toni Dumančić: a developer from Mostar who builds websites, apps and business systems for organisations in the city and for companies abroad.",
    aboutTitle: "One person, not an agency",
    about: [
      "Larger software companies in Mostar make sense when you need a team of ten. A studio like this one makes sense when you want to talk to the person who writes the code, and when the project is a defined system rather than an ongoing staffing need.",
      "The work is done from Mostar. There is no walk-in office, so please get in touch first by email, through the contact form or by booking a call.",
    ],
    casesTitle: "What this looks like for local businesses",
    cases: [
      { t: "Hotels and accommodation", d: "Hotel Mostar got a bilingual website with rooms, conference halls and links to reservations.", slug: "hotel-mostar" },
      { t: "Cafés and restaurants", d: "TAPP puts the menu behind a QR code in nine languages and lets guests order from the table, which helps in a tourist town.", slug: "tapp" },
      { t: "Associations and parishes", d: "The parish of Polog, just outside Mostar, publishes mass times, notices and albums without calling a developer.", slug: "zupa-polog" },
      { t: "Advertising and media", d: "The LED screen network of Digital Media in Herzegovina can be booked online through RENTL.", slug: "rentl" },
      { t: "Creative businesses", d: "A drone videographer from Herzegovina presents his work on a fast, cinematic one-page site.", slug: "dronmatej" },
      { t: "Salons and services", d: "A barber shop in Sarajevo replaced a paid booking system with its own calendar and reports.", slug: "gentlemens" },
    ],
    servicesTitle: "Services available from Mostar",
    remoteTitle: "Working with clients outside Bosnia and Herzegovina",
    remote: [
      { t: "Same time zone as Central Europe", d: "Mostar shares working hours with Zagreb, Berlin and Vienna, so calls don't need calendar gymnastics." },
      { t: "Everything in writing", d: "Scope, milestones and price are agreed before development, and progress is visible through a preview link." },
      { t: "Experience with German companies", d: "Sage 100 integrations and automated pricing were built remotely for companies in Germany." },
    ],
    faqs: [
      { q: "Do you have an office in Mostar I can visit?", a: "There is no public office. Write or book a call first and we'll agree how to talk." },
      { q: "Is dumancic.dev a software company or a freelancer?", a: "It's an independent studio run by one developer, Toni Dumančić. You get one point of contact for design, development and deployment." },
      { q: "Which languages can we work in?", a: "English, Croatian and Bosnian." },
      { q: "Is my project too small?", a: "A small, clearly defined project is a good way to start. If a ready-made tool would solve it for less, I'll point you to it." },
    ],
  },
  hr: {
    title: "Programer i softverski studio u Mostaru | dumancic.dev",
    description:
      "Tražite programera ili IT firmu u Mostaru? dumancic.dev je neovisni softverski studio: web stranice, aplikacije i poslovni sustavi za hotele, ugostitelje, udruge i firme.",
    h1: "Programer i neovisni softverski studio u Mostaru",
    lead: "dumancic.dev vodi Toni Dumančić, programer iz Mostara. Izrađuje web stranice, aplikacije i poslovne sustave za organizacije iz Hercegovine i za firme u inozemstvu.",
    aboutTitle: "Jedan programer, a ne agencija",
    about: [
      "Veća IT firma u Mostaru dobar je izbor kad vam treba tim od deset ljudi. Ovakav studio ima smisla kad želite razgovarati s osobom koja piše kod i kad je riječ o jasno određenom sustavu, a ne o stalnom najmu ljudi.",
      "Posao se radi iz Mostara. Ured za stranke ne postoji, pa se prvo javite e-mailom, preko obrasca ili dogovorite poziv.",
    ],
    casesTitle: "Kako to izgleda za domaće firme",
    cases: [
      { t: "Hoteli i smještaj", d: "Hotel Mostar dobio je dvojezičnu stranicu sa sobama, dvoranama i poveznicama za rezervaciju.", slug: "hotel-mostar" },
      { t: "Kafići i restorani", d: "TAPP stavlja meni iza QR koda na devet jezika, a gost može naručiti sa stola. U turističkom gradu to se odmah osjeti.", slug: "tapp" },
      { t: "Udruge i župe", d: "Župa Polog kraj Mostara sama objavljuje raspored misa, obavijesti i albume, bez zvanja programera.", slug: "zupa-polog" },
      { t: "Oglašavanje i mediji", d: "Mreža LED ekrana tvrtke Digital Media u Hercegovini može se rezervirati preko interneta kroz RENTL.", slug: "rentl" },
      { t: "Kreativne djelatnosti", d: "Snimatelj dronom iz Hercegovine predstavlja radove na brzoj, filmskoj stranici.", slug: "dronmatej" },
      { t: "Saloni i usluge", d: "Brijačnica u Sarajevu zamijenila je plaćeni sustav vlastitim kalendarom i izvještajima.", slug: "gentlemens" },
    ],
    servicesTitle: "Što možete naručiti",
    remoteTitle: "Suradnja s klijentima izvan Mostara",
    remote: [
      { t: "Isto radno vrijeme kao srednja Europa", d: "Mostar je u istoj vremenskoj zoni kao Zagreb, Berlin i Beč, pa je dogovor jednostavan." },
      { t: "Sve u pisanom obliku", d: "Opseg, etape i cijena dogovoreni su prije razvoja, a napredak pratite na poveznici za pregled." },
      { t: "Iskustvo s firmama u Njemačkoj", d: "Integracije sa Sage 100 i automatske cijene rađene su na daljinu za firme u Njemačkoj." },
    ],
    faqs: [
      { q: "Imate li ured u Mostaru?", a: "Ured za posjete ne postoji. Javite se porukom ili rezervirajte poziv pa ćemo se dogovoriti." },
      { q: "Je li dumancic.dev IT firma ili samostalni programer?", a: "To je neovisni studio koji vodi jedan programer, Toni Dumančić. Za dizajn, razvoj i puštanje u rad imate jednu osobu za kontakt." },
      { q: "Je li moj projekt premalen?", a: "Manji, jasno određen projekt dobar je početak. Ako bi gotov alat to riješio jeftinije, uputit ću vas na njega." },
      { q: "Radite li izvan Mostara i Hercegovine?", a: "Da, s klijentima u cijeloj Bosni i Hercegovini, Hrvatskoj, Njemačkoj i šire. Suradnja se odvija na daljinu." },
    ],
  },
  de: {
    title: "Softwareentwickler in Bosnien für deutsche Unternehmen | dumancic.dev",
    description:
      "Softwareentwicklung aus Bosnien ohne Agentur dazwischen: ein direkter Ansprechpartner in Mostar, mitteleuropäische Arbeitszeiten und Erfahrung mit Sage-100-Projekten.",
    h1: "Softwareentwicklung aus Bosnien, mit einem direkten Ansprechpartner",
    lead: "dumancic.dev ist das Studio von Toni Dumančić in Mostar. Sie arbeiten ohne Vertriebsebene und ohne wechselnde Teams direkt mit dem Entwickler.",
    aboutTitle: "Wann das passt und wann nicht",
    about: [
      "Klassisches IT-Outsourcing vermittelt Teams. Wenn Sie dauerhaft fünf oder zehn Entwickler benötigen, ist ein größerer Anbieter die bessere Wahl. Für ein klar umrissenes System, eine Schnittstelle oder eine erste Produktversion ist ein einzelner verantwortlicher Entwickler oft der kürzere Weg.",
      "Die Projektsprache ist Englisch. Benutzeroberflächen auf Deutsch gehören bereits zu ausgelieferten Projekten.",
    ],
    casesTitle: "Beispiele aus der Praxis",
    cases: [
      { t: "Onlineshop und Sage 100", d: "Middleware zwischen Magento 2.4 und Sage 100 für einen deutschen Händler, mit 400 automatisierten Tests.", slug: "shop-erp-middleware" },
      { t: "Automatische Preisberechnung", d: "Ein System für einen Edelmetallhändler in Deutschland, das Kurse in Shoppreise übersetzt.", slug: "price-engine" },
      { t: "Fragen an die ERP-Datenbank", d: "Eine Desktop-App beantwortet Fragen auf Deutsch, ausschließlich mit Leserechten.", slug: "erp-chat" },
      { t: "Hotellerie", d: "Zweisprachige Website für das Hotel Mostar mit Zimmern, Konferenzräumen und Buchungslinks.", slug: "hotel-mostar" },
      { t: "Private KI", d: "Eine öffentliche Messung, was ein Server für 214 € im Monat als Unternehmensassistent leistet.", slug: "private-ai-benchmark" },
      { t: "Agentursoftware", d: "Ein quelloffener Arbeitsbereich mit Zeiterfassung, Rechnungen und Kundenportal.", slug: "radiona" },
    ],
    servicesTitle: "Leistungen",
    remoteTitle: "So funktioniert die Zusammenarbeit",
    remote: [
      { t: "Gleiche Zeitzone", d: "Mostar hat dieselbe Uhrzeit wie Berlin, Wien und Zürich. Abstimmungen passen in den normalen Arbeitstag." },
      { t: "Schriftliche Grundlage", d: "Umfang, Meilensteine und Preis stehen vor Beginn fest, den Fortschritt sehen Sie über einen Vorschaulink." },
      { t: "Betrieb bei Ihnen", d: "Auf Wunsch läuft die Software in Containern auf Ihrem eigenen Server." },
    ],
    faqs: [
      { q: "Gehört Bosnien und Herzegowina zur EU?", a: "Nein. Für personenbezogene Daten bedeutet das eine Übermittlung in ein Drittland, die vertraglich geregelt sein muss. Oft lässt es sich vermeiden, indem mit anonymisierten Testdaten entwickelt wird und das System bei Ihnen läuft." },
      { q: "In welcher Sprache kommunizieren wir?", a: "Auf Englisch, schriftlich und in Gesprächen." },
      { q: "Was passiert bei Urlaub oder Krankheit?", a: "Sie arbeiten mit einer Person, das ist ein reales Risiko. Dagegen helfen verbreitete Technologien, Zugriff auf den Code während des gesamten Projekts und eine dokumentierte Übergabe." },
      { q: "Können Sie eine Schnittstelle zu unserem ERP bauen?", a: "Mit Sage 100 liegt konkrete Erfahrung vor. Bei anderen Systemen prüfe ich zuerst, welche API oder welcher Datenzugriff vorhanden ist." },
    ],
  },
};

/* ---------- kontakt ---------- */
export const contactPage: Record<Locale, Meta & { directTitle: string; locationK: string; locationV: string; emailK: string; callK: string; callV: string; langK: string; langV: string; helpTitle: string; help: string[] }> = {
  en: {
    title: "Contact: Discuss Your Software Project | dumancic.dev",
    description: "Send a short description of your project or book a call. Replies within 24 hours from Toni Dumančić, software developer in Mostar, Bosnia and Herzegovina.",
    h1: "Discuss your project",
    lead: "A few sentences are enough. You'll get a reply within 24 hours, and a written scope with timeline and price after the first call.",
    directTitle: "Direct contact",
    locationK: "Location", locationV: "Mostar, Bosnia and Herzegovina", emailK: "Email", callK: "Call", callV: "Pick a time in the calendar", langK: "Languages", langV: "English, Croatian, Bosnian",
    helpTitle: "Useful to mention",
    help: ["What the problem is today and who it affects", "Which systems or websites are already in use", "Any fixed date, such as a season, launch or event", "A budget range, if you have one"],
  },
  hr: {
    title: "Kontakt: razgovarajmo o vašem projektu | dumancic.dev",
    description: "Pošaljite kratak opis projekta ili dogovorite poziv. Odgovor u roku od 24 sata. Toni Dumančić, programer iz Mostara, Bosna i Hercegovina.",
    h1: "Razgovarajmo o vašem projektu",
    lead: "Dovoljno je nekoliko rečenica. Odgovor stiže u roku od 24 sata, a nakon prvog razgovora dobijete pisani opseg s rokom i cijenom.",
    directTitle: "Izravan kontakt",
    locationK: "Lokacija", locationV: "Mostar, Bosna i Hercegovina", emailK: "E-mail", callK: "Poziv", callV: "Odaberite termin u kalendaru", langK: "Jezici", langV: "Hrvatski, bosanski, engleski",
    helpTitle: "Što je korisno navesti",
    help: ["Koji je problem danas i koga pogađa", "Koje sustave ili stranice već koristite", "Fiksni datum, npr. početak sezone ili događaj", "Okvirni budžet, ako ga imate"],
  },
  de: {
    title: "Kontakt: Projekt besprechen | dumancic.dev",
    description: "Beschreiben Sie kurz Ihr Projekt oder buchen Sie ein Gespräch. Antwort innerhalb von 24 Stunden von Toni Dumančić, Softwareentwickler in Mostar.",
    h1: "Projekt besprechen",
    lead: "Einige Sätze genügen, gern auf Deutsch. Sie erhalten innerhalb von 24 Stunden eine Antwort auf Englisch und nach dem Erstgespräch Umfang, Zeitplan und Preis schriftlich.",
    directTitle: "Direkter Kontakt",
    locationK: "Standort", locationV: "Mostar, Bosnien und Herzegowina", emailK: "E-Mail", callK: "Gespräch", callV: "Termin im Kalender wählen", langK: "Sprachen", langV: "Englisch, Kroatisch, Bosnisch",
    helpTitle: "Hilfreiche Angaben",
    help: ["Worin das Problem heute besteht und wen es betrifft", "Welche Systeme oder Websites bereits im Einsatz sind", "Feste Termine, etwa Saisonstart oder Messe", "Ein Budgetrahmen, falls vorhanden"],
  },
};

/* ---------- o nama ---------- */
export const aboutPage: Record<Locale, {
  title: string; description: string; eyebrow: string; intro: string; email: string;
  experience: string; experienceNote: string; awards: string; skills: string; skillItems: Point[];
  press: string; pressText: string; mediaTitle: string; articlesTitle: string; events: string; eventItems: string[]; profiles: string;
}> = {
  en: {
    title: "About Toni Dumančić, Software Developer in Mostar | dumancic.dev",
    description: "Toni Dumančić is a software developer from Mostar and the founder of dumancic.dev. Experience, awards from ARCA to Superteam Balkan, press and profiles.",
    eyebrow: "About", intro: "", email: "Email me", experience: "Professional experience", experienceNote: "", awards: "Awards & recognition", skills: "Technical skills & expertise", skillItems: [],
    press: "Press & mentions", pressText: "TV, a podcast, a talk and articles, mostly in Croatian or Bosnian, linked to the original.", mediaTitle: "TV, podcast & video", articlesTitle: "Articles",
    events: "Talks & stages",
    eventItems: [
      "Superteam Balkan Demo Day, Belgrade 2026: pitched RENTL",
      "MoneyMotion 2025: presented the public pilot of ChainVerify",
      "AI Mostar: co-organiser and speaker",
      "Conference on artificial intelligence in Bosnia and Herzegovina, Mostar 2024: talk on connecting AI and blockchain",
    ],
    profiles: "Profiles",
  },
  hr: {
    title: "Toni Dumančić, programer iz Mostara | O nama | dumancic.dev",
    description: "Toni Dumančić je programer iz Mostara i osnivač studija dumancic.dev. Iskustvo, nagrade od ARCA-e do Superteam Balkana, objave u medijima i profili.",
    eyebrow: "O nama",
    intro: "Programer sam iz Mostara i osnivač studija dumancic.dev. Radim na webu, poslovnim sustavima, blockchainu i infrastrukturi, a dio vremena posvećujem otvorenom kodu i domaćoj tehnološkoj zajednici. Najviše volim proizvode koji stvarno zažive: sigurne, održive i korisne.",
    email: "Pošaljite e-mail", experience: "Iskustvo", experienceNote: "Opisi uloga su na engleskom jeziku.", awards: "Nagrade i priznanja", skills: "Tehnička znanja",
    skillItems: [
      { t: "Next.js i React", d: "Brze web aplikacije i stranice s Next.js-om, Reactom i TypeScriptom, uredne za tražilice i za održavanje." },
      { t: "Blockchain (Solana i Ethereum)", d: "Pametni ugovori u Rustu i Solidityju, novčanici i arhitektura dApp aplikacija." },
      { t: "Backend i API", d: "Node.js, REST i GraphQL, baze PostgreSQL i MongoDB te integracije s drugim sustavima." },
      { t: "DevOps i infrastruktura", d: "CI/CD s GitHub Actionsom, Docker i Kubernetes, AWS i DigitalOcean, nadzor i automatizacija." },
    ],
    press: "Objave u medijima i zajednici", pressText: "Televizija, podcast, predavanje i članci, s poveznicom na izvornik.", mediaTitle: "TV, podcast i video", articlesTitle: "Članci",
    events: "Predavanja i nastupi",
    eventItems: [
      "Superteam Balkan Demo Day, Beograd 2026.: predstavljanje RENTL-a",
      "MoneyMotion 2025.: predstavljanje javnog pilota ChainVerifyja",
      "AI Mostar: suorganizator i govornik",
      "Konferencija o umjetnoj inteligenciji u Bosni i Hercegovini, Mostar 2024.: predavanje o povezivanju AI-ja i blockchaina",
    ],
    profiles: "Profili",
  },
  de: {
    title: "Toni Dumančić, Softwareentwickler aus Mostar | dumancic.dev",
    description: "Toni Dumančić ist Softwareentwickler aus Mostar und Gründer von dumancic.dev. Erfahrung, Auszeichnungen von ARCA bis Superteam Balkan, Presse und Profile.",
    eyebrow: "Über mich",
    intro: "Ich bin Softwareentwickler aus Mostar und Gründer von dumancic.dev. Ich arbeite an Webanwendungen, Geschäftssystemen, Blockchain-Produkten und Infrastruktur und engagiere mich in Open-Source-Projekten und der lokalen Tech-Community. Am liebsten baue ich Dinge, die tatsächlich genutzt werden.",
    email: "E-Mail schreiben", experience: "Berufserfahrung", experienceNote: "Die Beschreibungen der Stationen sind auf Englisch.", awards: "Auszeichnungen", skills: "Technische Kenntnisse",
    skillItems: [
      { t: "Next.js und React", d: "Schnelle Webanwendungen und Websites mit Next.js, React und TypeScript, gut auffindbar und wartbar." },
      { t: "Blockchain (Solana und Ethereum)", d: "Smart Contracts in Rust und Solidity, Wallet-Anbindung und dApp-Architektur." },
      { t: "Backend und APIs", d: "Node.js, REST und GraphQL, PostgreSQL und MongoDB sowie Schnittstellen zu anderen Systemen." },
      { t: "DevOps und Infrastruktur", d: "CI/CD mit GitHub Actions, Docker und Kubernetes, AWS und DigitalOcean, Monitoring und Automatisierung." },
    ],
    press: "Presse und Erwähnungen", pressText: "Fernsehen, Podcast, Vortrag und Artikel, meist auf Kroatisch oder Bosnisch, jeweils mit Link zum Original.", mediaTitle: "TV, Podcast und Video", articlesTitle: "Artikel",
    events: "Vorträge und Bühnen",
    eventItems: [
      "Superteam Balkan Demo Day, Belgrad 2026: Pitch von RENTL",
      "MoneyMotion 2025: Vorstellung des öffentlichen Piloten von ChainVerify",
      "AI Mostar: Mitorganisator und Redner",
      "Konferenz zu künstlicher Intelligenz in Bosnien und Herzegowina, Mostar 2024: Vortrag über KI und Blockchain",
    ],
    profiles: "Profile",
  },
};

export type Press = {
  outlet: string; date: string; title: string; url: string;
  /** Jezik naslova; bez njega je hrvatski/bosanski. */
  lang?: "en";
  /** Zašto je članak ovdje, kad se to iz naslova ne vidi. */
  note?: Record<Locale, string>;
};

/** Podcasti i snimke. Provjereno 22. 12. 2026. */
export const media: Press[] = [
  {
    outlet: "RTV Herceg-Bosne, YouTube",
    date: "2025-02-20",
    title: "AI Mostar - konferencija koja otkriva smjer tehnološke budućnosti",
    url: "https://www.youtube.com/watch?v=tcuKLhiSL6c",
    note: { en: "TV report on the conference I co-organised", hr: "TV prilog o konferenciji koju sam suorganizirao", de: "TV-Beitrag über die von mir mitorganisierte Konferenz" },
  },
  {
    outlet: "YouTube",
    date: "2024-05-28",
    title: "Povezivanje umjetne inteligencije s blockchainom",
    url: "https://www.youtube.com/watch?v=RFevjtDQjPE",
    note: { en: "Conference talk, Mostar", hr: "Predavanje na konferenciji, Mostar", de: "Konferenzvortrag, Mostar" },
  },
  {
    outlet: "CryptoAdria Podcast #9, YouTube",
    date: "2024-03-31",
    title: "Toni Dumančić: Najmlađi blockchain developer",
    url: "https://www.youtube.com/watch?v=nzl7LifC1gs",
    note: { en: "Podcast guest", hr: "Gost podcasta", de: "Gast im Podcast" },
  },
];

/** Provjereno 22. 12. 2026.: svaka poveznica otvorena i spominje Tonija ili njegov projekt. Najnovije prvo. */
export const press: Press[] = [
  {
    outlet: "Tehnološki park Split",
    date: "2025-06-26",
    title: "Solana Startup Village at Split Technology Park successfully concluded",
    url: "https://tps.com.hr/en/solana-startup-village-at-split-technology-park-successfully-concluded/",
    lang: "en",
    note: { en: "SolarSurge, 3rd place", hr: "SolarSurge, 3. mjesto", de: "SolarSurge, 3. Platz" },
  },
  {
    outlet: "Crypto.ba",
    date: "2025-02-04",
    title: "Upoznajte budućnost: AI Mostar Konferencija!",
    url: "https://crypto.ba/t/upoznajte-buducnost-ai-mostar-konferencija/7876",
    note: { en: "Speaker and organiser", hr: "Predavač i organizator", de: "Redner und Organisator" },
  },
  {
    outlet: "Grad Šibenik",
    date: "2024-10-17",
    title: "Srebrna i zlatna medalja za šibenske inovatore na ARCA i AGRO ARCA 2024. sajmovima u Zagrebu",
    url: "https://www.sibenik.hr/clanci/srebrna-i-zlatna-medalja-za-sibenske-inovatore-na-arca-i-agro-arca-2024-sajmovima-u-zagrebu/12760.html",
    note: { en: "ChainVerify, gold medal", hr: "ChainVerify, zlatna medalja", de: "ChainVerify, Goldmedaille" },
  },
  {
    outlet: "eZadar",
    date: "2024-10-17",
    title: "Mladi inovatori Toni Dumančić i Luka Relja nagrađeni zlatnom i srebrnom medaljom",
    url: "https://ezadar.net.hr/dogadaji/820415/mladi-inovatori-toni-dumancic-i-luka-relja-nagradjeni-zlatnom-i-srebrnom-medaljom/",
  },
  {
    outlet: "Bljesak.info",
    date: "2024-06-12",
    title: "6 razloga koji će odgovoriti na pitanje zašto je Srednja elektrotehnička škola Ruđera Boškovića dobar izbor",
    url: "https://bljesak.info/magazin/obrazovanje/sest-razloga-koji-ce-odgovoriti-na-pitanje-zasto-je-srednja-elektrotehnicka-skola-rudera-boskovica-dobar-izbor/475421",
    note: { en: "2nd place at a hackathon", hr: "2. mjesto na hackathonu", de: "2. Platz bei einem Hackathon" },
  },
  {
    outlet: "Crypto.ba",
    date: "2024-05-30",
    title: "Toni Dumančić: Povezivanje umjetne inteligencije s blockchainom",
    url: "https://crypto.ba/t/toni-dumancic-povezivanje-umjetne-inteligencije-s-blockchainom/7747",
  },
  {
    outlet: "Crypto.ba",
    date: "2024-05-21",
    title: "Zlato na 9. izložbi inovacija I3G Ivanić Grad",
    url: "https://crypto.ba/t/zlato-toni-dumancic-9-izlozba-inovacija-i3g-ivanic-grad/7733",
  },
  {
    outlet: "Hercegovina.info",
    date: "2024-04-02",
    title: "Jedan od najmlađih programera u svijetu kriptovaluta, Mostarac Toni Dumančić tek je krenuo u srednju školu",
    url: "https://www.hercegovina.info/vijesti/bih/jedan-od-najmladjih-programera-u-svijetu-kriptovaluta-mostarac-toni-dumancic-tek-je-krenuo-u-srednju-skolu/222920/",
  },
  {
    outlet: "Crypto.ba",
    date: "2023-10-19",
    title: "Toni Dumančić trijumfirao na 21. međunarodnoj izložbi inovacija ARCA 2023",
    url: "https://crypto.ba/t/toni-dumancic-clan-crypto-ba-trijumfirao-je-na-21-medunarodnoj-izlozbi-inovacija-arca-2023/7439",
  },
  {
    outlet: "Bljesak.info",
    date: "2023-10-17",
    title: "Mladi inovator iz Mostara trijumfirao na Međunarodnoj izložbi inovacija ARCA 2023.",
    url: "https://bljesak.info/magazin/obrazovanje/mladi-inovator-iz-mostara-trijumfirao-na-medunarodnoj-izlozbi-inovacija-arca-2023/435323",
  },
  {
    outlet: "Kupreški radio",
    date: "2023-10-17",
    title: "Zlatna medalja za našeg Kuprešaka Tonija Dumančića",
    url: "https://www.kupreskiradio.com/zlatna-medalja-za-naseg-kupresaka-tonija-dumancica",
  },
  {
    outlet: "TRIS portal",
    date: "2023-10-16",
    title: "Društvo inovatora Faust Vrančić – Šibenik osvojilo je čak četiri zlatna odličja!",
    url: "https://tris.com.hr/2023/10/drustvo-inovatora-faust-vrancic-sibenik-osvojilo-je-cak-cetiri-zlatna-odlicja/",
    note: { en: "RestoRitam, gold medal", hr: "RestoRitam, zlatna medalja", de: "RestoRitam, Goldmedaille" },
  },
];
