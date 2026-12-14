import type { MetadataRoute } from "next";
import { getPosts } from "@/lib/posts";
import { SITE_URL } from "@/lib/seo";

const date = (d: string) => (d && !Number.isNaN(Date.parse(d)) ? new Date(d) : undefined);

export default function sitemap(): MetadataRoute.Sitemap {
  const work = getPosts("work");
  const blog = getPosts("blog");
  const latest = (posts: typeof work) =>
    posts.map((p) => date(p.metadata.publishedAt)).filter(Boolean).sort((a, b) => +b! - +a!)[0];

  return [
    { url: SITE_URL, lastModified: latest([...work, ...blog]), priority: 1 },
    { url: `${SITE_URL}/about`, priority: 0.8 },
    { url: `${SITE_URL}/work`, lastModified: latest(work), priority: 0.9 },
    { url: `${SITE_URL}/blog`, lastModified: latest(blog), priority: 0.7 },
    ...work.map((p) => ({
      url: `${SITE_URL}/work/${p.slug}`,
      lastModified: date(p.metadata.publishedAt),
      priority: 0.8,
    })),
    ...blog.map((p) => ({
      url: `${SITE_URL}/blog/${p.slug}`,
      lastModified: date(p.metadata.publishedAt),
      priority: 0.6,
    })),
  ];
}
