import { getPosts, type Post } from "@/lib/posts";
import { workSections } from "@/content/site";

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
export function getWorkGroups(projects: Post[] = getPosts("work")): WorkSectionGroup[] {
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
  return groups.filter((g) => g.posts.length);
}

/** Sekcija projekta i sljedeći projekt u istoj sekciji (u krug). */
export function getWorkContext(slug: string) {
  const groups = getWorkGroups();
  const group = groups.find((g) => g.posts.some((p) => p.slug === slug));
  if (!group) return { group: undefined, next: undefined };
  const i = group.posts.findIndex((p) => p.slug === slug);
  const next = group.posts.length > 1 ? group.posts[(i + 1) % group.posts.length] : undefined;
  return { group, next };
}
