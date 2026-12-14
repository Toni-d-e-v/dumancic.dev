import type { Metadata } from "next";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { Reveal } from "@/components/Reveal";
import { getPosts, type Post } from "@/lib/posts";
import { workSections } from "@/content/site";
import { WorkBrowser, type WorkGroup, type WorkItem } from "@/components/WorkBrowser";

const mono = "var(--font-mono), monospace";

export const metadata: Metadata = {
  alternates: { canonical: "/work" },
  title: "Work",
  description: "Products and projects designed, built and shipped by Toni Dumančić.",
};

/** "RENTL – Book ad space…" → ime "RENTL" i podnaslov "Book ad space…". */
function splitTitle(title: string): { name: string; tagline?: string } {
  const m = title.match(/^(.+?)\s+[–—-]\s+(.+)$/) ?? title.match(/^([^:]+):\s+(.+)$/);
  return m ? { name: m[1].trim(), tagline: m[2].trim() } : { name: title };
}

function toItem(p: Post): WorkItem {
  const { name, tagline } = splitTitle(p.metadata.title);
  const year = /^\d{4}/.test(p.metadata.publishedAt ?? "") ? p.metadata.publishedAt.slice(0, 4) : undefined;
  return {
    slug: p.slug,
    name,
    tagline,
    summary: p.metadata.summary,
    image: p.metadata.images?.[0] ?? p.metadata.image,
    tag: p.metadata.tag,
    year,
  };
}

function groupProjects(projects: Post[]): WorkGroup[] {
  const bySlug = new Map(projects.map((p) => [p.slug, p]));
  const used = new Set<string>();
  const groups: WorkGroup[] = workSections.map((sec) => ({
    id: sec.id,
    label: sec.label,
    title: sec.title,
    blurb: sec.blurb,
    layout: sec.layout,
    featured: sec.featured ?? 0,
    items: sec.slugs.flatMap((slug) => {
      const p = bySlug.get(slug);
      if (!p || used.has(slug)) return [];
      used.add(slug);
      return [toItem(p)];
    }),
  }));
  const rest = projects.filter((p) => !used.has(p.slug)).map(toItem);
  if (rest.length) groups.push({ id: "more", label: "More", title: "More", layout: "bento", featured: 0, items: rest });
  return groups.filter((g) => g.items.length);
}

export default function WorkPage() {
  const projects = getPosts("work");
  const groups = groupProjects(projects);

  return (
    <div style={{ background: "var(--bg)", color: "var(--ink)", minHeight: "100vh" }}>
      <Nav workCount={projects.length} />
      <main
        className="dd-section"
        style={{ paddingTop: "clamp(40px,8vw,72px)", paddingBottom: "var(--section-gap)" }}
      >
        <Reveal>
          <div style={{ marginBottom: 16 }}>
            <span style={{ fontFamily: mono, fontSize: 12, letterSpacing: "2.5px", textTransform: "uppercase", color: "#6E6A64" }}>
              <span style={{ color: "var(--accent)" }}>+</span> Selected work
            </span>
          </div>
          <h1
            style={{
              fontSize: "clamp(36px,5vw,64px)",
              fontWeight: 700,
              letterSpacing: "-0.03em",
              lineHeight: 1.05,
              margin: "0 0 32px",
              maxWidth: "16ch",
            }}
          >
            Products I&apos;ve designed &amp; shipped
          </h1>
        </Reveal>

        <WorkBrowser groups={groups} />
      </main>
      <Footer />
    </div>
  );
}
