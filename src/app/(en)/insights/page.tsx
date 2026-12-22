import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Footer } from "@/components/Footer";
import { JsonLd } from "@/components/JsonLd";
import { Nav } from "@/components/Nav";
import { Breadcrumbs } from "@/components/PageShell";
import { getPosts, getWorkCount } from "@/lib/posts";
import { collectionGraph } from "@/lib/schema";
import { absoluteUrl, ogImage } from "@/lib/seo";

const title = "Insights on Software, ERP and AI Projects | dumancic.dev";
const description = "Notes from real projects: integrations, AI tools, Solana and running software in production.";
const crumbs = [
  { name: "Home", path: "/" },
  { name: "Insights", path: "/insights" },
];

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: absoluteUrl("/insights") },
  openGraph: { type: "website", url: absoluteUrl("/insights"), siteName: "dumancic.dev", title, description, images: [ogImage("en")] },
};

/** Dok nema nijednog objavljenog članka, stranica ne postoji (404). */
export default function InsightsPage() {
  const posts = getPosts("insights");
  if (!posts.length) notFound();
  return (
    <div style={{ background: "var(--bg)", color: "var(--ink)", minHeight: "100vh" }}>
      <JsonLd
        data={collectionGraph({ path: "/insights", title, description, crumbs, items: posts.map((p) => ({ name: p.metadata.title, path: `/insights/${p.slug}` })) })}
      />
      <Nav workCount={getWorkCount()} />
      <main className="dd-section sv-main">
        <Breadcrumbs crumbs={crumbs} />
        <header className="sv-hero">
          <h1>Insights</h1>
          <p>{description}</p>
        </header>
        <div className="sv-cards">
          {posts.map((p) => (
            <Link key={p.slug} href={`/insights/${p.slug}`} className="sv-card sv-card-link">
              <h2>{p.metadata.title}</h2>
              <p>{p.metadata.summary}</p>
              <span aria-hidden="true">→</span>
            </Link>
          ))}
        </div>
      </main>
      <Footer />
    </div>
  );
}
