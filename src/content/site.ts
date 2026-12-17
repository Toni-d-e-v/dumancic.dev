export const contactEmail = "info@dumancic.dev";
export const calendarLink = "https://cal.com/tonidumancic";

/**
 * Kratka poruka o dostupnosti, npr. "Taking on 2 new projects for Q1 2027".
 * Prazno = ne prikazuje se nigdje. Upiši samo ako je istina.
 */
export const availability = "";

export const person = {
  name: "Toni Dumančić",
  role: "Founder · dumancic.dev",
  avatar: "/toni.jpg",
  location: "Mostar",
};

export const social = {
  github: "https://github.com/toni-d-e-v",
  linkedin: "https://www.linkedin.com/in/toni-dumancic/",
  x: "https://x.com/toni__dev",
  email: `mailto:${contactEmail}`,
};

export const stats = [
  { num: "11", label: "Awards & hackathon wins" },
  { num: "10+", label: "Products shipped" },
  { num: "5+", label: "Years building" },
  { num: "2", label: "Startups founded" },
];

export type Service = {
  no: string;
  title: string;
  desc: string;
  stack: string[];
};

export const services: Service[] = [
  {
    no: "01",
    title: "Web3 & Blockchain",
    desc: "Smart contracts, DeFi protocols, NFT platforms and dApps built with Solidity, Rust and modern Web3 tooling.",
    stack: ["Solidity", "Rust", "Solana", "Ethereum"],
  },
  {
    no: "02",
    title: "Full-Stack Development",
    desc: "End-to-end web apps with React, Next.js, Node.js and TypeScript — built around clean UX and solid architecture.",
    stack: ["Next.js", "React", "Node.js", "TypeScript"],
  },
  {
    no: "03",
    title: "Cloud & DevOps",
    desc: "Scalable cloud setups, CI/CD pipelines, containerization and infrastructure automation on AWS, Azure and GCP.",
    stack: ["Docker", "Kubernetes", "AWS", "GitHub Actions"],
  },
  {
    no: "04",
    title: "Technical Consulting",
    desc: "Architecture reviews, tech-stack decisions, performance work and honest technical guidance.",
    stack: ["Architecture", "Audits", "Strategy"],
  },
];

export const industries = [
  "Startups",
  "Fintech",
  "Web3 / DeFi",
  "SaaS Platforms",
  "Hospitality",
  "Energy",
  "HealthTech",
  "E-commerce",
];

export const stack = [
  "Next.js",
  "React",
  "TypeScript",
  "Solidity",
  "Rust",
  "Node.js",
  "PostgreSQL",
  "Docker",
  "AWS",
];

export type Award = {
  place: string;
  title: string;
  meta: string;
  slug?: string;
  description?: string;
};

/** One placement/win within a FeaturedAward — a featured card can bundle several. */
export type FeaturedAwardEntry = {
  place: string;
  meta: string;
  slug?: string;
};

/**
 * The 4 headline boxes on the homepage. Each is its own org-specific card —
 * logo up top, one or more placements bundled underneath.
 */
export type FeaturedAward = {
  org: string;
  logo?: string;
  /** force a dark/colored source logo to solid white so it reads on the dark card */
  logoInvert?: boolean;
  entries: FeaturedAwardEntry[];
  description?: string;
};

export const featuredAwards: FeaturedAward[] = [
  {
    org: "Superteam Balkan",
    logo: "/images/logos/superteam.svg",
    entries: [
      { place: "3rd Place", meta: "Startup Village · Split 2025 · SolarSurge", slug: "solarsurge" },
      { place: "Judge's Honorable Mention", meta: "Demo Day · Belgrade 2026 · RENTL", slug: "rentl" },
    ],
    description:
      "Superteam Balkan's Demo Day draws builders, investors and judges from across the world — recognition here carries real international weight.",
  },
  {
    org: "MoneyMotion Conference",
    logo: "/images/logos/momo.gif",
    entries: [{ place: "Top 20 Selected Projects", meta: "CertHub · ChainVerify", slug: "chainverify" }],
    description:
      "ChainVerify — our blockchain-based document verification platform under the CertHub brand — was selected into MoneyMotion's Top 20 from a national pool of startups.",
  },
  {
    org: "British Council — AI Mostar",
    logo: "/images/logos/british-council.svg",
    logoInvert: true,
    entries: [{ place: "Most Innovative Project", meta: "AI Mostar Conference", slug: "aimostar" }],
    description:
      "Recognized as the Most Innovative Project at AI Mostar, the youth-driven AI conference I co-organized and spoke at in Mostar.",
  },
  {
    org: "Sveučilište u Mostaru",
    logo: "/images/logos/sumit.png",
    entries: [
      { place: "2nd Place", meta: "SUM Hackathon 2024 · ChainVerify", slug: "chainverify" },
      { place: "2nd Place", meta: "SUM Hackathon 2025 · 3D drone scan of Stari Most" },
      { place: "3rd Place", meta: "SUM Hackathon 2026 · Autonomous tree-planting drone" },
    ],
  },
];

/** Full record — every award, in order. Used on the About page. */
export const awards: Award[] = [
  {
    place: "3rd Place",
    title: "Superteam Balkan Startup Village",
    meta: "Split 2025 · SolarSurge",
    slug: "solarsurge",
  },
  {
    place: "Judge's Honorable Mention",
    title: "Superteam Balkan Demo Day",
    meta: "Belgrade 2026 · RENTL",
    slug: "rentl",
  },
  {
    place: "Most Innovative Project",
    title: "British Council — AI Mostar",
    meta: "AI Mostar Conference",
    slug: "aimostar",
  },
  {
    place: "Top 20 Selected Projects",
    title: "MoneyMotion Conference",
    meta: "CertHub · ChainVerify",
    slug: "chainverify",
  },
  {
    place: "Gold Medal",
    title: "ARCA Exhibition of Inventions",
    meta: "Zagreb 2024 · ChainVerify",
    slug: "chainverify",
  },
  {
    place: "Gold Medal",
    title: "ARCA Exhibition of Inventions",
    meta: "Zagreb 2023 · Restoritam",
  },
  {
    place: "Gold Medal",
    title: "I3G Innovation Fair",
    meta: "2025 · ChainVerify",
    slug: "chainverify",
  },
  {
    place: "2nd Place",
    title: "SUM Hackathon",
    meta: "2024 · ChainVerify",
    slug: "chainverify",
  },
  {
    place: "2nd Place",
    title: "SUM Hackathon",
    meta: "2025 · 3D drone scan of Stari Most",
  },
  {
    place: "3rd Place",
    title: "SUM Hackathon",
    meta: "2026 · Autonomous tree-planting drone",
  },
  {
    place: "1st Place",
    title: "Idena COREA Hackathon",
    meta: "Phaos Wallet · 2022",
    slug: "phaos",
  },
];

/**
 * Orgs for the hero "Recognized at" tile. Drop a logo file at each `logo` path
 * (under /public) to show the logo; until then it falls back to the name chip.
 */
export const heroRecognition = [
  { name: "Superteam Balkan", logo: "/images/logos/superteam.svg", invert: true, size: "md" },
  { name: "Crypto.ba", logo: "/images/logos/cryptoba.png", invert: true, size: "base" },
  { name: "Colosseum", logo: "/images/logos/colosseum.svg", invert: false, size: "base" },
  { name: "British Council", logo: "/images/logos/british-council.svg", invert: false, size: "base" },
  { name: "ARCA", logo: "/images/logos/arca.svg", invert: true, size: "sm" },
  { name: "MoneyMotion", logo: "/images/logos/momo.gif", invert: false, size: "base" },
];
export const quotes = [
  {
    text: "Toni is one of the most promising young developers in the region. His work on blockchain and community projects through Crypto.ba speaks for itself.",
    name: "Nedžad Smajić",
    role: "Founder, Crypto.ba",
    initials: "NS",
    avatar: "/images/nedzad-smajic.jpg",
  },
  {
    text: "I was genuinely impressed by Toni and his team. As I said on stage — this is a young, capable group with the potential to build world-class solutions.",
    name: "Edin Mehić",
    role: "Entrepreneur & Investor",
    initials: "EM",
    avatar: "/images/edin.jpg",
  },
  {
    text: "I told Toni he might be the first unicorn founder from Bosnia. The clarity, vision and execution he showed on stage were world-class.",
    name: "Josip Volarević",
    role: "Superteam Balkan",
    initials: "JV",
    avatar: "/images/josipv.jpg",
  },
];

export const faqs = [
  {
    q: "How long does a typical project take?",
    a: "It depends on scope, but most projects run 4–12 weeks from kickoff to launch. After our first call I’ll give you a clear timeline with milestones.",
  },
  {
    q: "How do you work with clients?",
    a: "I keep it simple: a short discovery call, a written scope and timeline, then steady progress with regular check-ins so you always know where things stand.",
  },
  {
    q: "What technologies do you work with?",
    a: "Mostly Next.js, React, Node.js and TypeScript on the web side, plus Solidity and Rust for blockchain. I pick the stack that fits the problem, not the other way around.",
  },
  {
    q: "Can you join an existing team?",
    a: "Yes — I’m comfortable dropping into an existing codebase and workflow, whether that’s a short contract, a specific feature, or ongoing support.",
  },
];

/** "How we work" na naslovnici. Temeljeno na FAQ-u: poziv → pisani opseg → izrada → podrška. */
export const processSteps = [
  {
    no: "01",
    title: "Discovery call",
    desc: "A short call about the problem, the users and what success looks like. No pitch deck needed.",
    gets: "An honest take on approach & fit",
  },
  {
    no: "02",
    title: "Written scope",
    desc: "A clear scope, a timeline with milestones and a price — in writing, before any work starts.",
    gets: "Scope, milestones & price",
  },
  {
    no: "03",
    title: "Build in the open",
    desc: "Steady progress with regular check-ins, so you always know where things stand and can steer early.",
    gets: "Regular check-ins",
  },
  {
    no: "04",
    title: "Launch & support",
    desc: "Deployment, monitoring and handover — plus ongoing support if you want me to stay on.",
    gets: "A live product & handover",
  },
];

/**
 * Načini suradnje. `from` je okvirna cijena ("from €4k"); prazno = ne prikazuje se.
 */
export const engagements = [
  {
    title: "Fixed-scope project",
    desc: "A product, platform or website built from scope to launch. Most run 4–12 weeks.",
    fit: "New products & MVPs",
    from: "",
  },
  {
    title: "Ongoing partnership",
    desc: "A monthly retainer for new features, infrastructure and support after launch.",
    fit: "Live products that keep growing",
    from: "",
  },
  {
    title: "Join your team",
    desc: "I drop into your codebase and workflow for a contract, a specific feature or a hard problem.",
    fit: "Teams that need senior hands",
    from: "",
  },
];

/** Chipovi u kontakt formi — idu u tijelo maila. */
export const contactOptions = {
  type: ["Web app", "Web3", "Website", "AI / Integration", "Other"],
  budget: ["Under €5k", "€5–15k", "€15–40k", "€40k+", "Not sure yet"],
  timeline: ["ASAP", "1–3 months", "3+ months", "Flexible"],
};

export const footerCols = [
  {
    title: "Studio",
    links: [
      { t: "Home", h: "/#top" },
      { t: "Awards", h: "/#awards" },
      { t: "Services", h: "/#services" },
      { t: "Work", h: "/work" },
      { t: "About", h: "/about" },
      { t: "Process", h: "/#process" },
    ],
  },
  {
    title: "Work",
    links: [
      { t: "CrypTap", h: "/work/cryptap" },
      { t: "TAPP", h: "/work/tapp" },
      { t: "LetsGo Fitness", h: "/work/letsgoapp" },
      { t: "SolarSurge", h: "/work/solarsurge" },
    ],
  },
  {
    title: "Connect",
    links: [
      { t: "GitHub", h: social.github },
      { t: "LinkedIn", h: social.linkedin },
      { t: "X", h: social.x },
      { t: "Email", h: social.email },
    ],
  },
];

export const about = {
  intro:
    "I’m a Mostar-based Web3 and full-stack developer who likes building things that actually ship — scalable, secure, and genuinely useful. I work across blockchain, SaaS platforms, and cloud infrastructure, and I spend a good chunk of my time on open-source projects and the local tech community.",
  calendarLink: "https://cal.com/tonidumancic",
  languages: ["English", "Bosnian", "Croatian"],
  experiences: [
    {
      company: "Superteam Balkan",
      timeframe: "2025 – Present",
      role: "Member & Builder",
      achievements: [
        "Member of Superteam Balkan — the regional Solana community supporting builders, founders and contributors across the Balkans.",
        "Built RENTL and SolarSurge as submissions for Colosseum Solana hackathons — RENTL auctions ad space on any surface (settled in USDC), and SolarSurge turns surplus solar energy into crypto rewards via DePIN.",
        "SolarSurge earned 3rd place at the Superteam Balkan Solana Startup Village (Split 2025).",
        "Pitched RENTL at the Superteam Balkan Demo Day 2026 in Belgrade (30 teams, 100+ in the room, 2.3k watching live) and earned a Judge’s Honorable Mention.",
      ],
    },
    {
      company: "Dumancic.dev",
      timeframe: "2024 – Present",
      role: "Founder & Full-Stack Developer",
      achievements: [
        "Founded dumancic.dev as a hub for personal and collaborative projects in blockchain, AI, and web infrastructure.",
        "Created Cirql — an AI-powered networking app for conferences, enabling smart attendee matching, meeting scheduling, and live notifications.",
        "Built Tapp — a SaaS platform that digitizes menus and enables contactless ordering for cafes, restaurants, and hotels.",
        "Deliver open-source tools and SaaS prototypes that combine innovation with real-world use.",
      ],
    },
    {
      company: "Crypto.ba",
      timeframe: "2023 – Present",
      role: "Blockchain Developer & Community Contributor",
      achievements: [
        "Active contributor to Crypto.ba — Bosnia’s leading blockchain community fostering crypto adoption, education, and innovation.",
        "Worked on infrastructure and integrations across RuXCrypto (RXC) and its ecosystem platforms including RXCGames and Cex.ba.",
        "Supported RXC technical development during its listing on Whitebit, with trading pairs such as RXC/USDT, BTC, ETH, and BAM.",
        "Collaborated on expanding blockchain accessibility, transparency, and education across the region.",
      ],
    },
    {
      company: "CertHub",
      timeframe: "2024 – Present",
      role: "Founder & Technical Lead",
      achievements: [
        "Led development of CertHub — a SaaS platform built on ChainVerify for blockchain-based document verification.",
        "Designed backend architecture, APIs, and dashboards supporting scalable multi-chain workflows.",
        "Presented the public pilot at MoneyMotion 2025, demonstrating live verification.",
      ],
    },
    {
      company: "Marionette.dev",
      timeframe: "2025 – Present",
      role: "DevOps & Backend Engineer",
      achievements: [
        "Manage and scale Marionette’s cloud infrastructure, CI/CD pipelines, and containerized services.",
        "Implement automated deployment, monitoring, and alerting systems to ensure reliability.",
        "Collaborate with developers to optimize backend performance and streamline workflows.",
      ],
    },
  ],
  skills: [
    {
      title: "Next.js & React",
      description:
        "Fast, scalable, SEO-optimized web apps using Next.js, React, Tailwind CSS, and state management with Redux and Zustand.",
    },
    {
      title: "Blockchain (Solana & Ethereum)",
      description:
        "Smart contract development (Solidity, Rust), wallet integrations, dApp architecture, and interaction with blockchain APIs.",
    },
    {
      title: "Backend & API Development",
      description:
        "Node.js, Express, RESTful and GraphQL API design, database management (PostgreSQL, MongoDB), and scalable microservices.",
    },
    {
      title: "DevOps & Cloud Infrastructure",
      description:
        "CI/CD pipelines (GitHub Actions), containerization (Docker, Kubernetes), cloud platforms (AWS, DigitalOcean), monitoring and automation.",
    },
  ],
};

/** The single hero "Featured project" highlight. */
export const featuredProject = {
  slug: "cryptap",
  label: "CrypTap — merchant POS",
  shot: "/images/projects/cryptap/cover.webp",
  blurb:
    "A non-custodial crypto payment platform — in-store POS with a dedicated hardware terminal, hosted e-commerce checkout and trustless on-chain settlement across 7 EVM chains and Solana.",
  metrics: ["8 chains", "Non-custodial"],
  tags: ["Web3", "Solana", "Hardware"],
};

/** Slugs of the projects featured on the landing "Selected work" section, in order. */
export const featuredWorkSlugs = ["cryptap", "tapp", "letsgoapp"];

/** Short labels for the featured-work image badges, keyed by slug. */
export const workShotLabels: Record<string, string> = {
  cryptap: "CrypTap — merchant POS",
  tapp: "TAPP — product UI",
  letsgoapp: "LetsGo — mobile app",
  solarsurge: "SolarSurge — DePIN",
};

/** Tag chips for featured-work cards, keyed by slug. */
export const workTags: Record<string, string[]> = {
  cryptap: ["Web3", "Solana", "Payments"],
  tapp: ["SaaS", "Next.js", "Hospitality"],
  letsgoapp: ["Mobile", "AI", "Fitness"],
  solarsurge: ["Web3", "DePIN", "Energy"],
};

/**
 * Raspored stranice /work: sekcije redom, a unutar svake projekti redom kako
 * su navedeni. Projekt koji nije ni u jednoj sekciji ide na kraj, pod "More".
 * Slug koji (još) ne postoji u content/work se preskače.
 */
export type WorkLayout = "showcase" | "bento" | "dense" | "list";
export type WorkSection = {
  id: string;
  /** Naziv na filteru; title je naslov sekcije. */
  label: string;
  title: string;
  blurb?: string;
  /** showcase: prvi `featured` široko pa bento; bento; dense: gusta mreža; list: redovi. */
  layout: WorkLayout;
  featured?: number;
  slugs: string[];
};

export const workSections: WorkSection[] = [
  {
    id: "products",
    label: "Products",
    title: "Products",
    layout: "showcase",
    featured: 2,
    blurb: "Platforms and apps I designed, built and run.",
    slugs: ["cryptap", "radiona", "vereins-crm", "tapp", "gentlemens", "rentl", "letsgoapp", "solarsurge", "chainverify"],
  },
  {
    id: "open-source",
    label: "Open source",
    title: "Open source & research",
    layout: "bento",
    blurb: "Protocols, developer tools and studies, with the code public.",
    slugs: ["leash", "parhelion", "private-ai-benchmark", "sense-mcp", "consensus-playground", "phaos"],
  },
  {
    id: "websites",
    label: "Websites",
    title: "Websites",
    layout: "dense",
    blurb: "Sites for hotels, parishes, societies, shops and creators.",
    slugs: ["hotel-mostar", "zupa-polog", "dronmatej", "faust-vrancic", "solie", "aimostar", "letsgo", "vila", "davcast", "cryptoba"],
  },
  {
    id: "client-work",
    label: "Client work",
    title: "Client integrations",
    layout: "list",
    blurb: "Back-office systems for companies in Germany. Clients are confidential, so names and data are blurred.",
    slugs: ["shop-erp-middleware", "price-engine", "erp-chat"],
  },
];
