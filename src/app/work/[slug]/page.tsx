import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { Reveal } from "@/components/Reveal";
import { CustomMDX } from "@/components/mdx";
import { getPosts, getPost, getWorkCount } from "@/lib/posts";
import { getWorkContext, splitTitle, yearOf } from "@/lib/work";
import { calendarLink } from "@/content/site";

const mono = "var(--font-mono), monospace";

/** Podijeli MDX na sekcije po naslovima "## ", ne gledajući unutar blokova koda. */
function splitSections(src: string): string[] {
  const out: string[] = [];
  let cur: string[] = [];
  let fence = false;
  for (const line of src.split("\n")) {
    if (/^\s*(```|~~~)/.test(line)) fence = !fence;
    if (!fence && line.startsWith("## ") && cur.join("").trim()) {
      out.push(cur.join("\n"));
      cur = [];
    }
    cur.push(line);
  }
  if (cur.join("").trim()) out.push(cur.join("\n"));
  return out;
}

function Shot({ src, alt, wide = true }: { src: string; alt: string; wide?: boolean }) {
  return (
    <figure className={wide ? "dd-shot dd-shot-wide" : "dd-shot"}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={src} alt={alt} loading="lazy" />
    </figure>
  );
}

export function generateStaticParams() {
  return getPosts("work").map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost("work", slug);
  if (!post) return {};
  const { title, summary, publishedAt, images, image } = post.metadata;
  const cover = images?.[0] ?? image;
  return {
    title,
    description: summary,
    alternates: { canonical: `/work/${slug}` },
    openGraph: {
      type: "article",
      url: `/work/${slug}`,
      siteName: "dumancic.dev",
      title,
      description: summary,
      publishedTime: publishedAt,
      authors: ["Toni Dumančić"],
      images: cover ? [cover] : ["/images/og/home.jpg"],
    },
    twitter: { card: "summary_large_image", title, description: summary, creator: "@toni__dev" },
  };
}

export default async function WorkProject({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getPost("work", slug);
  if (!post) notFound();

  const { metadata } = post;
  const { group, next } = getWorkContext(slug);
  const lead = metadata.team?.[0];
  const glance = [
    lead?.role && { k: "Role", v: lead.role },
    metadata.industries.length > 0 && { k: "Industry", v: metadata.industries.join(" · ") },
    group && group.id !== "more" && { k: "Type", v: group.label },
    yearOf(post) && { k: "Year", v: yearOf(post)! },
    metadata.team?.length > 1 && { k: "Team", v: metadata.team.map((t) => t.name).join(", ") },
  ].filter(Boolean) as { k: string; v: string }[];
  const images = metadata.images ?? [];
  // Prva slika ide na vrh; ostale redom iza sekcija, osim iza zadnje (Tech Stack,
  // poveznice). Što ne stane između sekcija, ide u mrežu na kraju.
  const sections = splitSections(post.content);
  const slots = Math.max(sections.length - 1, 0);
  const inline = images.slice(1, 1 + slots);
  const rest = images.slice(1 + slots);

  return (
    <div style={{ background: "var(--bg)", color: "var(--ink)", minHeight: "100vh" }}>
      <Nav workCount={getWorkCount()} />
      <main
        className="dd-section"
        style={{ maxWidth: 860, paddingTop: "clamp(36px,8vw,64px)", paddingBottom: "var(--section-gap)" }}
      >
        <Link
          href="/work"
          className="dd-link-hover"
          style={{
            fontFamily: mono,
            fontSize: 13,
            letterSpacing: "1px",
            textTransform: "uppercase",
            color: "#605C56",
            textDecoration: "none",
          }}
        >
          ← All projects
        </Link>

        <Reveal>
        <h1
          style={{
            fontSize: "clamp(30px,4.4vw,52px)",
            fontWeight: 700,
            letterSpacing: "-0.03em",
            lineHeight: 1.08,
            margin: "28px 0 16px",
          }}
        >
          {metadata.title}
        </h1>
        <p style={{ fontSize: 19, lineHeight: 1.55, color: "#605C56", margin: "0 0 24px" }}>
          {metadata.summary}
        </p>

        {metadata.outcome && (
          <p className="pj-outcome">
            <span className="pj-outcome-k">Outcome</span>
            {metadata.outcome}
          </p>
        )}

        <dl className="pj-glance">
          {glance.map((g) => (
            <div key={g.k}>
              <dt>{g.k}</dt>
              <dd>{g.v}</dd>
            </div>
          ))}
        </dl>

        {metadata.metrics.length > 0 && (
          <ul className="pj-metrics" aria-label="Key facts">
            {metadata.metrics.map((m) => (
              <li key={m}>{m}</li>
            ))}
          </ul>
        )}

        {metadata.link && (
          <div style={{ marginBottom: 36 }}>
            <a
              href={metadata.link}
              target="_blank"
              rel="noopener noreferrer"
              className="dd-btn-accent"
              style={{
                display: "inline-flex",
                background:
                  "linear-gradient(180deg, color-mix(in srgb, var(--accent) 76%, #fff), var(--accent))",
                color: "#fff",
                textDecoration: "none",
                fontWeight: 600,
                fontSize: 15,
                padding: "12px 22px",
                borderRadius: 999,
                boxShadow: "inset 0 1px 0 rgba(255,255,255,0.4), 0 8px 20px -10px rgba(232,80,46,0.8)",
              }}
            >
              Visit live ↗
            </a>
          </div>
        )}
        </Reveal>

        {images[0] && (
          <Reveal>
            <Shot src={images[0]} alt={metadata.title} />
          </Reveal>
        )}

        <article>
          {sections.map((sec, i) => {
            const shot = i < sections.length - 1 ? inline[i] : undefined;
            return (
              <div key={i}>
                <Reveal>
                  <CustomMDX source={sec} />
                </Reveal>
                {shot && (
                  <Reveal>
                    <Shot src={shot} alt={metadata.title} />
                  </Reveal>
                )}
              </div>
            );
          })}
        </article>

        {rest.length > 0 && (
          <div className="dd-shot-grid">
            {rest.map((img, i) => (
              <Reveal key={img} delay={i * 80}>
                <Shot src={img} alt={metadata.title} wide={false} />
              </Reveal>
            ))}
          </div>
        )}

        {metadata.testimonial && (
          <Reveal>
            <figure className="pj-quote">
              <blockquote>&ldquo;{metadata.testimonial.quote}&rdquo;</blockquote>
              <figcaption>
                <strong>{metadata.testimonial.name}</strong>
                {metadata.testimonial.role && <span>{metadata.testimonial.role}</span>}
              </figcaption>
            </figure>
          </Reveal>
        )}

        <Reveal>
          <section className="pj-end" data-hide-floating-cta aria-label="Start a project">
            <div>
              <p className="pj-end-eyebrow">
                <span>+</span> Next step
              </p>
              <h2>Building something similar?</h2>
              <p className="pj-end-copy">
                Tell me what you&apos;re working on. After a short call you get a written scope, timeline and price.
              </p>
            </div>
            <div className="pj-end-actions">
              <a href={calendarLink} target="_blank" rel="noopener noreferrer" className="pj-end-primary dd-btn-accent">
                Book a call
              </a>
              <Link href="/#contact" className="pj-end-secondary">
                Send a brief
              </Link>
            </div>
          </section>
        </Reveal>

        {next && (
          <Reveal>
            <Link href={`/work/${next.slug}`} className="pj-next">
              <div className="pj-next-text">
                <span className="pj-next-k">Next in {group?.label ?? "work"} →</span>
                <span className="pj-next-name">{splitTitle(next.metadata.title).name}</span>
                {splitTitle(next.metadata.title).tagline && (
                  <span className="pj-next-tag">{splitTitle(next.metadata.title).tagline}</span>
                )}
              </div>
              {(next.metadata.images?.[0] ?? next.metadata.image) && (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={next.metadata.images?.[0] ?? next.metadata.image} alt="" loading="lazy" />
              )}
            </Link>
          </Reveal>
        )}
      </main>
      <Footer />
    </div>
  );
}
