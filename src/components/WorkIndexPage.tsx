import type { Metadata } from "next";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { Reveal } from "@/components/Reveal";
import { getPosts, type Post } from "@/lib/posts";
import { getWorkGroups, splitTitle, yearOf } from "@/lib/work";
import { JsonLd } from "@/components/JsonLd";
import { collectionGraph } from "@/lib/schema";
import { absoluteUrl, ogImage, workAlternates } from "@/lib/seo";
import { ui } from "@/content/ui";
import { workText } from "@/content/work";
import { ogLocale, routes, workPath, workPaths, type Locale } from "@/i18n/routes";
import { WorkBrowser, type WorkGroup, type WorkItem } from "@/components/WorkBrowser";

const mono = "var(--font-mono), monospace";

export function workIndexMetadata(locale: Locale): Metadata {
  const { title, description } = workText[locale];
  const url = absoluteUrl(workPath(locale));
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: url, languages: workAlternates() },
    openGraph: { type: "website", url, siteName: "dumancic.dev", title, description, locale: ogLocale[locale], images: [ogImage(locale)] },
    twitter: { card: "summary_large_image", title, description, creator: "@toni__dev", images: [ogImage(locale).url] },
  };
}

function toItem(p: Post, locale: Locale): WorkItem {
  const term = (s: string) => workText[locale].terms[s] ?? s;
  const { name, tagline } = splitTitle(p.metadata.title);
  return {
    href: workPath(locale, p.slug),
    slug: p.slug,
    name,
    tagline,
    summary: p.metadata.summary,
    image: p.metadata.images?.[0] ?? p.metadata.image,
    tag: p.metadata.tag && term(p.metadata.tag),
    year: yearOf(p),
    industries: p.metadata.industries.map(term),
  };
}

export function WorkIndexPage({ locale }: { locale: Locale }) {
  const t = workText[locale];
  const projects = getPosts("work", locale);
  const groups: WorkGroup[] = getWorkGroups(projects, locale).map(({ posts, ...g }) => ({
    ...g,
    items: posts.map((p) => toItem(p, locale)),
  }));

  return (
    <div style={{ background: "var(--bg)", color: "var(--ink)", minHeight: "100vh" }}>
      <JsonLd
        data={collectionGraph({
          path: workPath(locale),
          title: t.title,
          description: t.description,
          crumbs: [{ name: ui[locale].nav.home, path: routes.home[locale] }, { name: t.crumb, path: workPath(locale) }],
          items: projects.map((p) => ({ name: splitTitle(p.metadata.title).name, path: workPath(locale, p.slug) })),
        }, locale)}
      />
      <Nav workCount={projects.length} locale={locale} paths={workPaths()} />
      <main
        className="dd-section"
        style={{ paddingTop: "clamp(40px,8vw,72px)", paddingBottom: "var(--section-gap)" }}
      >
        <Reveal>
          <div style={{ marginBottom: 16 }}>
            <span style={{ fontFamily: mono, fontSize: 12, letterSpacing: "2.5px", textTransform: "uppercase", color: "#6E6A64" }}>
              <span style={{ color: "var(--accent)" }}>+</span> {t.eyebrow}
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
            {t.h1}
          </h1>
        </Reveal>

        <WorkBrowser groups={groups} locale={locale} />
      </main>
      <Footer locale={locale} />
    </div>
  );
}
