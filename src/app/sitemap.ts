import type { MetadataRoute } from "next";
import { locales, pageKeys, routes, workPath } from "@/i18n/routes";
import { getPosts, type Post } from "@/lib/posts";
import { absoluteUrl, languageAlternates, workAlternates } from "@/lib/seo";

const date = (d?: string) => (d && !Number.isNaN(Date.parse(d)) ? new Date(d) : undefined);
const modified = (p: Post) => date(p.metadata.updatedAt) ?? date(p.metadata.publishedAt);
const latest = (posts: Post[]) =>
  posts.map(modified).filter((d): d is Date => !!d).sort((a, b) => +b - +a)[0];

/** lastmod samo tamo gdje postoji stvaran datum u sadržaju. */
export default function sitemap(): MetadataRoute.Sitemap {
  const work = getPosts("work");
  const insights = getPosts("insights");

  return [
    ...pageKeys.flatMap((key) =>
      locales.map((l) => ({
        url: absoluteUrl(routes[key][l]),
        alternates: { languages: languageAlternates(key) },
      })),
    ),
    ...locales.flatMap((l) => [
      { url: absoluteUrl(workPath(l)), lastModified: latest(work), alternates: { languages: workAlternates() } },
      ...work.map((p) => ({
        url: absoluteUrl(workPath(l, p.slug)),
        lastModified: modified(p),
        alternates: { languages: workAlternates(p.slug) },
      })),
    ]),
    ...(insights.length ? [{ url: absoluteUrl("/insights"), lastModified: latest(insights) }] : []),
    ...insights.map((p) => ({ url: absoluteUrl(`/insights/${p.slug}`), lastModified: modified(p) })),
  ];
}
