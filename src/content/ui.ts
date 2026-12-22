import type { Locale } from "@/i18n/routes";

/** Tekst sučelja na tri jezika. Samo stringovi, da se smije slati u client komponente. */
const en = {
  jobTitle: "Software developer & founder",
  nav: {
    awards: "Awards", services: "Services", work: "Work", about: "About", process: "Process", faq: "FAQ", contact: "Contact",
    call: "Schedule a call", open: "Open menu", close: "Close menu", menu: "Menu", language: "Language", home: "Home", local: "Software studio in Mostar",
  },
  footer: {
    line: "Custom software from Mostar, for teams everywhere.",
    cta: "Discuss your project",
    studio: "Studio", services: "Services", work: "Work", connect: "Connect",
    allWork: "All projects", place: "Mostar, Bosnia and Herzegovina", built: "Designed & built in-house", email: "Email",
  },
  fcta: { eyebrow: "Have a project in mind?", title: "Book a call with Toni", short: "Book a call" },
  form: {
    title: "Have a project in mind?", sub: "I reply within 24 hours.", what: "What are we building?",
    name: "Name", email: "Email", company: "Company (optional)", details: "What are you working on?",
    budget: "Budget", timeline: "Timeline", optional: "optional",
    types: ["Web app", "Mobile app", "Website", "AI / Integration", "Web3", "Other"],
    budgets: ["Under €5k", "€5–15k", "€15–40k", "€40k+", "Not sure yet"],
    timelines: ["ASAP", "1–3 months", "3+ months", "Flexible"],
    errName: "Tell me what to call you.", errEmail: "That email doesn't look right.", errDetails: "A sentence or two is enough to start.",
    fail: "Something went wrong on my side. Your message is still here — try again, or", failLink: "send it by email",
    send: "Send request", sending: "Sending…", prefer: "Prefer email?",
    thanks: "Thanks — got it.", reply: "I'll reply to {email} within 24 hours with next steps.", rather: "Rather talk it through now?", book: "Book a call",
    subject: "New project inquiry — dumancic.dev",
  },
  service: {
    crumb: "Services", forWho: "Who it's for", capabilities: "What I can build for you", process: "How it runs", stack: "Technologies", proof: "Related work",
    proofNote: "", faq: "Questions clients ask", related: "Related services", read: "Read case study", details: "See details",
    ctaEyebrow: "Next step", ctaTitle: "Discuss your project", ctaText: "Tell me what you're working on. After a short call you get a written scope, timeline and price.",
    ctaCall: "Book a call", ctaWrite: "Send a brief", all: "All services",
  },
  overview: {
    title: "dumancic.dev at a glance",
    what: "dumancic.dev is an independent software development studio founded by Toni Dumančić and based in Mostar, Bosnia and Herzegovina. It builds custom software, web and mobile apps, AI automation, ERP integrations and blockchain products.",
    rows: [
      ["Who", "Toni Dumančić, software developer and founder"],
      ["Where", "Mostar, Bosnia and Herzegovina. Works remotely with clients elsewhere"],
      ["What", "Custom software, web and mobile apps, AI automation, ERP integrations, blockchain"],
      ["For whom", "Startups, small and mid-sized companies in Bosnia and Herzegovina, Croatia, Germany and beyond"],
      ["Technologies", "TypeScript, React, Next.js, Node.js, Python, Rust, Solidity, Solana, PostgreSQL, Docker"],
      ["Languages", "English, Croatian, Bosnian"],
    ],
    contact: "Contact",
  },
  notFound: { title: "This page doesn't exist", text: "The address may have changed. These are good places to continue:" },
};

export type Ui = typeof en;

const hr: Ui = {
  jobTitle: "Programer i osnivač",
  nav: {
    awards: "Nagrade", services: "Usluge", work: "Projekti", about: "O nama", process: "Proces", faq: "Pitanja", contact: "Kontakt",
    call: "Dogovorite poziv", open: "Otvori izbornik", close: "Zatvori izbornik", menu: "Izbornik", language: "Jezik", home: "Početna", local: "Softverski studio u Mostaru",
  },
  footer: {
    line: "Softver po mjeri iz Mostara, za timove bilo gdje.",
    cta: "Razgovarajmo o projektu",
    studio: "Studio", services: "Usluge", work: "Projekti", connect: "Povežimo se",
    allWork: "Svi projekti", place: "Mostar, Bosna i Hercegovina", built: "Dizajn i izrada: dumancic.dev", email: "E-mail",
  },
  fcta: { eyebrow: "Imate projekt na umu?", title: "Dogovorite poziv s Tonijem", short: "Dogovorite poziv" },
  form: {
    title: "Imate projekt na umu?", sub: "Odgovaram u roku od 24 sata.", what: "Što radimo?",
    name: "Ime", email: "E-mail", company: "Firma (neobavezno)", details: "Na čemu radite?",
    budget: "Budžet", timeline: "Rok", optional: "neobavezno",
    types: ["Web aplikacija", "Mobilna aplikacija", "Web stranica", "AI / integracija", "Web3", "Drugo"],
    budgets: ["Do 5.000 €", "5.000–15.000 €", "15.000–40.000 €", "Više od 40.000 €", "Još ne znam"],
    timelines: ["Što prije", "1–3 mjeseca", "Više od 3 mjeseca", "Fleksibilno"],
    errName: "Napišite kako vam se mogu obratiti.", errEmail: "E-mail adresa nije ispravna.", errDetails: "Za početak je dovoljna rečenica ili dvije.",
    fail: "Došlo je do greške na mojoj strani. Vaša poruka je još ovdje: pokušajte ponovno ili je", failLink: "pošaljite e-mailom",
    send: "Pošalji upit", sending: "Šaljem…", prefer: "Radije e-mailom?",
    thanks: "Hvala, poruka je stigla.", reply: "Odgovorit ću na {email} u roku od 24 sata sa sljedećim koracima.", rather: "Radije biste odmah razgovarali?", book: "Dogovorite poziv",
    subject: "Upit za projekt — dumancic.dev",
  },
  service: {
    crumb: "Usluge", forWho: "Kome je namijenjeno", capabilities: "Što mogu izraditi", process: "Kako izgleda suradnja", stack: "Tehnologije", proof: "Povezani projekti",
    proofNote: "", faq: "Česta pitanja", related: "Povezane usluge", read: "Pogledajte projekt", details: "Saznajte više",
    ctaEyebrow: "Sljedeći korak", ctaTitle: "Razgovarajmo o vašem projektu", ctaText: "Napišite na čemu radite. Nakon kratkog razgovora dobijete pisani opseg, rok i cijenu.",
    ctaCall: "Dogovorite poziv", ctaWrite: "Pošaljite upit", all: "Sve usluge",
  },
  overview: {
    title: "dumancic.dev ukratko",
    what: "dumancic.dev je neovisni studio za razvoj softvera iz Mostara, Bosna i Hercegovina, koji je osnovao Toni Dumančić. Izrađuje softver po mjeri, web i mobilne aplikacije, AI automatizaciju, ERP integracije i blockchain proizvode.",
    rows: [
      ["Tko", "Toni Dumančić, programer i osnivač"],
      ["Gdje", "Mostar, Bosna i Hercegovina, uz rad na daljinu"],
      ["Što", "Softver po mjeri, web i mobilne aplikacije, AI automatizacija, ERP integracije, blockchain"],
      ["Za koga", "Startupi te male i srednje firme u Bosni i Hercegovini, Hrvatskoj, Njemačkoj i šire"],
      ["Tehnologije", "TypeScript, React, Next.js, Node.js, Python, Rust, Solidity, Solana, PostgreSQL, Docker"],
      ["Jezici", "Hrvatski, bosanski, engleski"],
    ],
    contact: "Kontakt",
  },
  notFound: { title: "Ova stranica ne postoji", text: "Adresa se možda promijenila. Nastavite odavde:" },
};

const de: Ui = {
  jobTitle: "Softwareentwickler und Gründer",
  nav: {
    awards: "Auszeichnungen", services: "Leistungen", work: "Projekte", about: "Über mich", process: "Ablauf", faq: "Fragen", contact: "Kontakt",
    call: "Gespräch buchen", open: "Menü öffnen", close: "Menü schließen", menu: "Menü", language: "Sprache", home: "Startseite", local: "Softwareentwicklung aus Bosnien",
  },
  footer: {
    line: "Individuelle Software aus Mostar, für Teams überall.",
    cta: "Projekt besprechen",
    studio: "Studio", services: "Leistungen", work: "Projekte", connect: "Kontakt",
    allWork: "Alle Projekte", place: "Mostar, Bosnien und Herzegowina", built: "Gestaltet und entwickelt von dumancic.dev", email: "E-Mail",
  },
  fcta: { eyebrow: "Sie planen ein Projekt?", title: "Gespräch mit Toni buchen", short: "Gespräch buchen" },
  form: {
    title: "Sie planen ein Projekt?", sub: "Antwort innerhalb von 24 Stunden, auf Englisch.", what: "Worum geht es?",
    name: "Name", email: "E-Mail", company: "Unternehmen (optional)", details: "Woran arbeiten Sie?",
    budget: "Budget", timeline: "Zeitrahmen", optional: "optional",
    types: ["Webanwendung", "Mobile App", "Website", "KI / Schnittstelle", "Web3", "Sonstiges"],
    budgets: ["Unter 5.000 €", "5.000–15.000 €", "15.000–40.000 €", "Über 40.000 €", "Noch offen"],
    timelines: ["So bald wie möglich", "1–3 Monate", "Über 3 Monate", "Flexibel"],
    errName: "Bitte geben Sie Ihren Namen an.", errEmail: "Diese E-Mail-Adresse scheint nicht zu stimmen.", errDetails: "Ein bis zwei Sätze genügen für den Anfang.",
    fail: "Auf meiner Seite ist etwas schiefgelaufen. Ihre Nachricht ist noch da: Versuchen Sie es erneut oder", failLink: "senden Sie sie per E-Mail",
    send: "Anfrage senden", sending: "Wird gesendet…", prefer: "Lieber per E-Mail?",
    thanks: "Danke, Ihre Nachricht ist angekommen.", reply: "Ich antworte innerhalb von 24 Stunden an {email} mit den nächsten Schritten.", rather: "Lieber gleich sprechen?", book: "Gespräch buchen",
    subject: "Projektanfrage — dumancic.dev",
  },
  service: {
    crumb: "Leistungen", forWho: "Für wen es passt", capabilities: "Was ich für Sie umsetze", process: "So läuft es ab", stack: "Technologien", proof: "Passende Projekte",
    proofNote: "", faq: "Häufige Fragen", related: "Verwandte Leistungen", read: "Projekt ansehen", details: "Mehr erfahren",
    ctaEyebrow: "Nächster Schritt", ctaTitle: "Projekt besprechen", ctaText: "Schreiben Sie mir, woran Sie arbeiten. Nach einem kurzen Gespräch erhalten Sie Umfang, Zeitplan und Preis schriftlich.",
    ctaCall: "Gespräch buchen", ctaWrite: "Anfrage senden", all: "Alle Leistungen",
  },
  overview: {
    title: "dumancic.dev auf einen Blick",
    what: "dumancic.dev ist ein unabhängiges Studio für Softwareentwicklung aus Mostar, Bosnien und Herzegowina, gegründet von Toni Dumančić. Es entwickelt individuelle Software, Web- und Mobile-Apps, KI-Automatisierung, ERP-Schnittstellen und Blockchain-Produkte.",
    rows: [
      ["Wer", "Toni Dumančić, Softwareentwickler und Gründer"],
      ["Wo", "Mostar, Bosnien und Herzegowina. Zusammenarbeit remote"],
      ["Was", "Individuelle Software, Web- und Mobile-Apps, KI-Automatisierung, ERP-Schnittstellen, Blockchain"],
      ["Für wen", "Start-ups sowie kleine und mittlere Unternehmen in Bosnien und Herzegowina, Kroatien, Deutschland und darüber hinaus"],
      ["Technologien", "TypeScript, React, Next.js, Node.js, Python, Rust, Solidity, Solana, PostgreSQL, Docker"],
      ["Sprachen", "Englisch, Kroatisch, Bosnisch"],
    ],
    contact: "Kontakt",
  },
  notFound: { title: "Diese Seite gibt es nicht", text: "Möglicherweise hat sich die Adresse geändert. Hier geht es weiter:" },
};

export const ui: Record<Locale, Ui> = { en, hr, de };
