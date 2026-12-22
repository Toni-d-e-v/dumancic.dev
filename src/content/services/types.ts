import type { ServiceKey } from "@/i18n/routes";

export type Faq = { q: string; a: string };
export type Point = { t: string; d: string };

/**
 * Sadržaj jedne stranice usluge. Pravila: samo tvrdnje koje potvrđuje repozitorij
 * (content/work, src/content/site.ts), bez cijena, rokova i referenci kojih nema.
 */
export type ServiceContent = {
  key: ServiceKey;
  /** Kratko ime: kartice, breadcrumb, footer, Service schema. */
  name: string;
  /** <title> i meta description. */
  title: string;
  description: string;
  h1: string;
  lead: string;
  /** Jedna rečenica za karticu na popisu usluga. */
  card: string;
  problemsTitle: string;
  problems: Point[];
  forWho: string[];
  capabilities: Point[];
  stack: string[];
  steps: Point[];
  /** slug iz content/work + što taj projekt dokazuje. */
  proof: { slug: string; text: string }[];
  faqs: Faq[];
  related: ServiceKey[];
};
