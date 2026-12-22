import fs from "fs";
import path from "path";
import matter from "gray-matter";
import { notFound } from "next/navigation";
import type { Locale } from "@/i18n/routes";

export type Team = {
  name: string;
  role: string;
  avatar?: string;
  linkedIn?: string;
  bio?: string;
};

export type Testimonial = {
  quote: string;
  name: string;
  role?: string;
};

export type Metadata = {
  title: string;
  publishedAt: string;
  /** Stvarni datum zadnje izmjene; prazno ako nije mijenjano. */
  updatedAt?: string;
  /** Nacrt: vidljiv samo u razvoju, nikad u buildu ni sitemapu. */
  draft: boolean;
  summary: string;
  /** Slika za društvene mreže (jpg/png); na stranici se prikazuju `images`. */
  image?: string;
  images: string[];
  tag?: string;
  team: Team[];
  link?: string;
  /** Filter na /work, npr. ["Web3", "AI"]. */
  industries: string[];
  /** Kratke činjenice za "At a glance" — samo stvarne, iz sadržaja projekta. */
  metrics: string[];
  /** Jedna rečenica ishoda, prikazana na vrhu projekta. */
  outcome?: string;
  /** Citat klijenta, prikazan na kraju projekta. */
  testimonial?: Testimonial;
};

export type Post = {
  metadata: Metadata;
  slug: string;
  content: string;
};

function getMDXFiles(dir: string) {
  if (!fs.existsSync(dir)) return [];
  return fs.readdirSync(dir).filter((file) => path.extname(file) === ".mdx");
}

function readMDXFile(filePath: string): { metadata: Metadata; content: string } {
  if (!fs.existsSync(filePath)) notFound();

  const rawContent = fs.readFileSync(filePath, "utf-8");
  const { data, content } = matter(rawContent);

  const metadata: Metadata = {
    title: data.title || "",
    publishedAt: data.publishedAt || "",
    updatedAt: data.updatedAt || "",
    draft: data.draft === true,
    summary: data.summary || "",
    image: data.image || "",
    images: data.images || [],
    tag: data.tag || "",
    team: data.team || [],
    link: data.link || "",
    industries: data.industries || [],
    metrics: data.metrics || [],
    outcome: data.outcome || "",
    testimonial: data.testimonial?.quote ? data.testimonial : undefined,
  };

  return { metadata, content };
}

function getMDXData(dir: string): Post[] {
  return getMDXFiles(dir).map((file) => {
    const { metadata, content } = readMDXFile(path.join(dir, file));
    const slug = path.basename(file, path.extname(file));
    return { metadata, slug, content };
  });
}

/** Read all posts from a content directory, newest first. */
export type PostType = "work" | "insights";

/**
 * Prijevod projekta je content/work/<jezik>/<slug>.mdx: samo tekst, a slike,
 * linkovi, datumi i industrije dolaze iz engleskog izvornika.
 */
function translate(post: Post, dir: string): Post {
  const file = path.join(dir, `${post.slug}.mdx`);
  if (!fs.existsSync(file)) return post;
  const { data, content } = matter(fs.readFileSync(file, "utf-8"));
  const m = post.metadata;
  return {
    ...post,
    content,
    metadata: {
      ...m,
      title: data.title || m.title,
      summary: data.summary || m.summary,
      metrics: data.metrics || m.metrics,
      outcome: data.outcome || m.outcome,
      testimonial: data.testimonial || m.testimonial,
      team: m.team.map((t, i) => (i === 0 && data.role ? { ...t, role: data.role } : t)),
    },
  };
}

export function getPosts(type: PostType, locale: Locale = "en"): Post[] {
  const dir = path.join(process.cwd(), "content", type);
  const visible = getMDXData(dir).filter((p) => !p.metadata.draft || process.env.NODE_ENV === "development");
  const posts = locale === "en" ? visible : visible.map((p) => translate(p, path.join(dir, locale)));
  return posts.sort(
    (a, b) =>
      new Date(b.metadata.publishedAt).getTime() -
      new Date(a.metadata.publishedAt).getTime(),
  );
}

export function getPost(type: PostType, slug: string, locale: Locale = "en"): Post | undefined {
  return getPosts(type, locale).find((p) => p.slug === slug);
}

/** Number of work/project entries — used for the nav "Work" badge. */
export function getWorkCount(): number {
  return getPosts("work").length;
}
