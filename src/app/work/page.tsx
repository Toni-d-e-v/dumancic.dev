import type { Metadata } from "next";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { Reveal } from "@/components/Reveal";
import { getPosts, type Post } from "@/lib/posts";
import { getWorkGroups, splitTitle, yearOf } from "@/lib/work";
import { WorkBrowser, type WorkGroup, type WorkItem } from "@/components/WorkBrowser";

const mono = "var(--font-mono), monospace";

export const metadata: Metadata = {
  alternates: { canonical: "/work" },
  title: "Work",
  description: "Products and projects designed, built and shipped by Toni Dumančić.",
};

function toItem(p: Post): WorkItem {
  const { name, tagline } = splitTitle(p.metadata.title);
  return {
    slug: p.slug,
    name,
    tagline,
    summary: p.metadata.summary,
    image: p.metadata.images?.[0] ?? p.metadata.image,
    tag: p.metadata.tag,
    year: yearOf(p),
    industries: p.metadata.industries,
  };
}

export default function WorkPage() {
  const projects = getPosts("work");
  const groups: WorkGroup[] = getWorkGroups(projects).map(({ posts, ...g }) => ({
    ...g,
    items: posts.map(toItem),
  }));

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
