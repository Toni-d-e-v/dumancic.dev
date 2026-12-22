import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Footer } from "@/components/Footer";
import { JsonLd } from "@/components/JsonLd";
import { CustomMDX } from "@/components/mdx";
import { Nav } from "@/components/Nav";
import { Breadcrumbs, EndCta } from "@/components/PageShell";
import { person } from "@/content/site";
import { getPost, getPosts, getWorkCount } from "@/lib/posts";
import { articleGraph } from "@/lib/schema";
import { absoluteUrl, ogImage } from "@/lib/seo";
import { metaDescription } from "@/lib/work";

type Props = { params: Promise<{ slug: string }> };

export const generateStaticParams = () => getPosts("insights").map((p) => ({ slug: p.slug }));

const fmt = new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost("insights", slug);
  if (!post) return {};
  const { title, summary, publishedAt, updatedAt, image } = post.metadata;
  const description = metaDescription(summary);
  return {
    title,
    description,
    ...(post.metadata.draft ? { robots: { index: false } } : {}),
    alternates: { canonical: absoluteUrl(`/insights/${slug}`) },
    openGraph: {
      type: "article",
      url: absoluteUrl(`/insights/${slug}`),
      siteName: "dumancic.dev",
      title,
      description,
      publishedTime: publishedAt,
      modifiedTime: updatedAt || undefined,
      authors: [person.name],
      images: image ? [image] : [ogImage("en")],
    },
  };
}

export default async function InsightPage({ params }: Props) {
  const { slug } = await params;
  const post = getPost("insights", slug);
  if (!post) notFound();
  const m = post.metadata;
  const crumbs = [
    { name: "Home", path: "/" },
    { name: "Insights", path: "/insights" },
    { name: m.title, path: `/insights/${slug}` },
  ];
  return (
    <div style={{ background: "var(--bg)", color: "var(--ink)", minHeight: "100vh" }}>
      <JsonLd
        data={articleGraph({ path: `/insights/${slug}`, title: m.title, description: m.summary, published: m.publishedAt, modified: m.updatedAt, image: m.image, crumbs })}
      />
      <Nav workCount={getWorkCount()} />
      <main className="dd-section sv-main" style={{ maxWidth: 860 }}>
        <Breadcrumbs crumbs={crumbs} />
        <header className="sv-hero">
          <h1>{m.title}</h1>
          <p>{m.summary}</p>
          <p className="sv-note">
            By <Link href="/about">{person.name}</Link> · <time dateTime={m.publishedAt}>{fmt.format(new Date(m.publishedAt))}</time>
            {m.updatedAt && (
              <>
                {" "}
                · Updated <time dateTime={m.updatedAt}>{fmt.format(new Date(m.updatedAt))}</time>
              </>
            )}
          </p>
        </header>
        <article>
          <CustomMDX source={post.content} />
        </article>
        <EndCta locale="en" />
      </main>
      <Footer />
    </div>
  );
}
