import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { Reveal } from "@/components/Reveal";
import { CustomMDX } from "@/components/mdx";
import { getPosts, getPost, getWorkCount } from "@/lib/posts";
import { getWorkContext, metaDescription, servicesForWork, splitTitle, yearOf } from "@/lib/work";
import { imageSize } from "@/lib/images";
import { articleGraph } from "@/lib/schema";
import { absoluteUrl, workAlternates } from "@/lib/seo";
import { ui } from "@/content/ui";
import { workText } from "@/content/work";
import { getService } from "@/content/services";
import { ogLocale, routes, workPath, workPaths, type Locale } from "@/i18n/routes";
import { JsonLd } from "@/components/JsonLd";
import { Breadcrumbs } from "@/components/PageShell";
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

async function Shot({ src, alt, wide = true, eager }: { src: string; alt: string; wide?: boolean; eager?: boolean }) {
  const size = await imageSize(src);
  return (
    <figure className={wide ? "dd-shot dd-shot-wide" : "dd-shot"}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={src} alt={alt} loading={eager ? "eager" : "lazy"} fetchPriority={eager ? "high" : undefined} {...size} />
    </figure>
  );
}

export const workStaticParams = () => getPosts("work").map((p) => ({ slug: p.slug }));

export function workProjectMetadata(slug: string, locale: Locale): Metadata {
  const post = getPost("work", slug, locale);
  if (!post) return {};
  const { title, summary, publishedAt, images, image } = post.metadata;
  const cover = image || images?.[0];
  const description = metaDescription(summary);
  return {
    title: title.length > 58 ? { absolute: title } : title,
    description,
    alternates: { canonical: absoluteUrl(workPath(locale, slug)), languages: workAlternates(slug) },
    openGraph: {
      type: "article",
      url: absoluteUrl(workPath(locale, slug)),
      siteName: "dumancic.dev",
      title,
      description,
      locale: ogLocale[locale],
      publishedTime: publishedAt,
      authors: ["Toni Dumančić"],
      images: cover ? [cover] : [`/images/og/og-${locale}.jpg`],
    },
    twitter: { card: "summary_large_image", title, description, creator: "@toni__dev" },
  };
}

export function WorkProjectPage({ slug, locale }: { slug: string; locale: Locale }) {
  const t = workText[locale];
  const term = (s: string) => t.terms[s] ?? s;
  const post = getPost("work", slug, locale);
  if (!post) notFound();

  const { metadata } = post;
  const { group, next } = getWorkContext(slug, locale);
  const lead = metadata.team?.[0];
  const glance = [
    lead?.role && { k: t.role, v: lead.role },
    metadata.industries.length > 0 && { k: t.industry, v: metadata.industries.map(term).join(" · ") },
    group && group.id !== "more" && { k: t.type, v: group.label },
    yearOf(post) && { k: t.year, v: yearOf(post)! },
    metadata.team?.length > 1 && { k: t.team, v: metadata.team.map((m) => m.name).join(", ") },
  ].filter(Boolean) as { k: string; v: string }[];
  const images = metadata.images ?? [];
  const { name } = splitTitle(metadata.title);
  const crumbs = [
    { name: ui[locale].nav.home, path: routes.home[locale] },
    { name: t.crumb, path: workPath(locale) },
    { name, path: workPath(locale, slug) },
  ];
  const isRepo = metadata.link?.startsWith("https://github.com/");
  // Prva slika ide na vrh; ostale redom iza sekcija, osim iza zadnje (Tech Stack,
  // poveznice). Što ne stane između sekcija, ide u mrežu na kraju.
  const sections = splitSections(post.content);
  const slots = Math.max(sections.length - 1, 0);
  const inline = images.slice(1, 1 + slots);
  const rest = images.slice(1 + slots);

  return (
    <div style={{ background: "var(--bg)", color: "var(--ink)", minHeight: "100vh" }}>
      <JsonLd
        data={articleGraph({
          path: workPath(locale, slug),
          title: metadata.title,
          description: metadata.summary,
          published: metadata.publishedAt,
          modified: metadata.updatedAt,
          image: metadata.image || images[0],
          crumbs,
          code: isRepo ? { name, url: metadata.link! } : undefined,
        }, locale)}
      />
      <Nav workCount={getWorkCount()} locale={locale} paths={workPaths(slug)} />
      <main
        className="dd-section"
        style={{ maxWidth: 860, paddingTop: "clamp(36px,8vw,64px)", paddingBottom: "var(--section-gap)" }}
      >
        <Breadcrumbs crumbs={crumbs} />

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
            <span className="pj-outcome-k">{t.outcome}</span>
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
          <ul className="pj-metrics" aria-label={t.facts}>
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
              {isRepo ? t.source : t.live} ↗
            </a>
          </div>
        )}
        </Reveal>

        {images[0] && (
          <Reveal>
            <Shot src={images[0]} alt={metadata.title} eager />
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
                    <Shot src={shot} alt={`${name}, ${t.shot} ${i + 2}`} />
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
                <Shot src={img} alt={`${name}, ${t.shot} ${inline.length + i + 2}`} wide={false} />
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

        <nav className="sv-related" aria-label={t.related}>
          <span>{t.related}</span>
          {servicesForWork(post).map((k) => (
            <Link key={k} href={routes[k][locale]}>
              {getService(locale, k).name}
            </Link>
          ))}
        </nav>

        <Reveal>
          <section className="pj-end" aria-label={t.endTitle}>
            <div>
              <p className="pj-end-eyebrow">
                <span>+</span> {t.endEyebrow}
              </p>
              <h2>{t.endTitle}</h2>
              <p className="pj-end-copy">
                {t.endText}
              </p>
            </div>
            <div className="pj-end-actions">
              <a href={calendarLink} target="_blank" rel="noopener noreferrer" className="pj-end-primary dd-btn-accent">
                {t.endCall}
              </a>
              <Link href={routes.contact[locale]} className="pj-end-secondary">
                {t.endWrite}
              </Link>
            </div>
          </section>
        </Reveal>

        {next && (
          <Reveal>
            <Link href={workPath(locale, next.slug)} className="pj-next">
              <div className="pj-next-text">
                <span className="pj-next-k">{t.next(group?.label ?? t.crumb)} →</span>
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
      <Footer locale={locale} />
    </div>
  );
}
