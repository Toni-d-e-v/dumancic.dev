import { getPosts, type Post } from "@/lib/posts";
import { getServices } from "@/content/services";
import { workSections } from "@/content/site";
import { workText } from "@/content/work";
import type { Locale, ServiceKey } from "@/i18n/routes";

/** "RENTL – Book ad space…" → ime "RENTL" i podnaslov "Book ad space…". */
export function splitTitle(title: string): { name: string; tagline?: string } {
  const m = title.match(/^(.+?)\s+[–—-]\s+(.+)$/) ?? title.match(/^([^:]+):\s+(.+)$/);
  return m ? { name: m[1].trim(), tagline: m[2].trim() } : { name: title };
}

export function yearOf(p: Post): string | undefined {
  return /^\d{4}/.test(p.metadata.publishedAt ?? "") ? p.metadata.publishedAt.slice(0, 4) : undefined;
}

export type WorkSectionGroup = {
  id: string;
  label: string;
  title: string;
  blurb?: string;
  layout: (typeof workSections)[number]["layout"];
  featured: number;
  posts: Post[];
};

/**
 * Projekti po sekcijama iz site.ts, redom kako su navedeni. Što nije ni u
 * jednoj sekciji ide na kraj pod "More". Slug koji ne postoji se preskače.
 */
export function getWorkGroups(projects: Post[] = getPosts("work"), locale: Locale = "en"): WorkSectionGroup[] {
  const bySlug = new Map(projects.map((p) => [p.slug, p]));
  const used = new Set<string>();
  const groups: WorkSectionGroup[] = workSections.map((sec) => ({
    id: sec.id,
    label: sec.label,
    title: sec.title,
    blurb: sec.blurb,
    layout: sec.layout,
    featured: sec.featured ?? 0,
    posts: sec.slugs.flatMap((slug) => {
      const p = bySlug.get(slug);
      if (!p || used.has(slug)) return [];
      used.add(slug);
      return [p];
    }),
  }));
  const rest = projects.filter((p) => !used.has(p.slug));
  if (rest.length) groups.push({ id: "more", label: "More", title: "More", layout: "bento", featured: 0, posts: rest });
  return groups.filter((g) => g.posts.length).map((g) => ({ ...g, ...workText[locale].sections[g.id] }));
}

/** Sekcija projekta i sljedeći projekt u istoj sekciji (u krug). */
export function getWorkContext(slug: string, locale: Locale = "en") {
  const groups = getWorkGroups(getPosts("work", locale), locale);
  const group = groups.find((g) => g.posts.some((p) => p.slug === slug));
  if (!group) return { group: undefined, next: undefined };
  const i = group.posts.findIndex((p) => p.slug === slug);
  const next = group.posts.length > 1 ? group.posts[(i + 1) % group.posts.length] : undefined;
  return { group, next };
}

/** Usluge na čijim se stranicama projekt navodi kao dokaz; inače prema sekciji. */
export function servicesForWork(post: Post): ServiceKey[] {
  const direct = getServices("en").filter((s) => s.proof.some((p) => p.slug === post.slug)).map((s) => s.key);
  if (direct.length) return direct.slice(0, 3);
  const group = getWorkContext(post.slug).group?.id;
  if (group === "websites") return ["web"];
  if (post.metadata.industries.includes("Web3")) return ["blockchain"];
  if (post.metadata.industries.includes("AI")) return ["ai"];
  return ["custom"];
}

/** Sažetak skraćen na cijele rečenice koje stanu u opis u tražilici. */
export function metaDescription(text: string, max = 165): string {
  if (text.length <= max) return text;
  let out = "";
  for (const s of text.match(/[^.!?]+[.!?]+(?=\s|$)|.+$/g) ?? []) {
    if ((out + s).length > max) break;
    out += s;
  }
  if (out.trim().length >= 70) return out.trim();
  const cut = text.slice(0, max - 1);
  return `${cut.slice(0, cut.lastIndexOf(" ")).replace(/[\s,;:–—-]+$/, "")}…`;
}
