import fs from "fs";
import path from "path";
import matter from "gray-matter";
import { notFound } from "next/navigation";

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
  summary: string;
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
export function getPosts(type: "work"): Post[] {
  const dir = path.join(process.cwd(), "content", type);
  return getMDXData(dir).sort(
    (a, b) =>
      new Date(b.metadata.publishedAt).getTime() -
      new Date(a.metadata.publishedAt).getTime(),
  );
}

export function getPost(type: "work", slug: string): Post | undefined {
  return getPosts(type).find((p) => p.slug === slug);
}

/** Number of work/project entries — used for the nav "Work" badge. */
export function getWorkCount(): number {
  return getPosts("work").length;
}
