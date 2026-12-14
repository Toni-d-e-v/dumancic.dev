"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import type { WorkLayout } from "@/content/site";

export type WorkItem = {
  slug: string;
  name: string;
  tagline?: string;
  summary: string;
  image?: string;
  tag?: string;
  year?: string;
};

export type WorkGroup = {
  id: string;
  label: string;
  title: string;
  blurb?: string;
  layout: WorkLayout;
  featured: number;
  items: WorkItem[];
};

const ALL = "all";

/**
 * Bento na mreži od 12 stupaca, slaže se po redovima da nijedan red ne ostane
 * poluprazan: široko-usko, tri jednaka, usko-široko, pa ispočetka. Kraj se
 * prilagodi broju preostalih kartica.
 */
function bentoSpans(n: number): number[] {
  const rows = [[7, 5], [4, 4, 4], [5, 7]];
  const out: number[] = [];
  let r = 0;
  while (n > 0) {
    let row: number[];
    if (n >= 5) row = rows[r++ % rows.length];
    else if (n === 3) row = [4, 4, 4];
    else if (n === 4 || n === 2) row = out[out.length - 1] === 5 ? [5, 7] : [7, 5];
    else row = [12];
    out.push(...row);
    n -= row.length;
  }
  return out;
}

/** Slika cijela, bez rezanja; prazan rub popuni ista slika, zamućena. */
function Frame({ src, alt, ratio = "16 / 10" }: { src?: string; alt: string; ratio?: string }) {
  return (
    <div className="wk-frame" style={{ aspectRatio: ratio }}>
      {src && (
        <>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className="wk-frame-fill" src={src} alt="" aria-hidden />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className="wk-frame-img" src={src} alt={alt} loading="lazy" />
        </>
      )}
    </div>
  );
}

function Meta({ item }: { item: WorkItem }) {
  if (!item.tag && !item.year) return null;
  return (
    <p className="wk-meta">
      {item.tag && <span>{item.tag}</span>}
      {item.year && <span>{item.year}</span>}
    </p>
  );
}

function Showcase({ item, flip }: { item: WorkItem; flip: boolean }) {
  return (
    <Link href={`/work/${item.slug}`} className={`wk-card wk-showcase${flip ? " wk-flip" : ""}`} style={{ viewTransitionName: `wk-${item.slug}` }}>
      <Frame src={item.image} alt={item.name} />
      <div className="wk-showcase-text">
        <Meta item={item} />
        <h3 className="wk-name wk-name-xl">{item.name}</h3>
        {item.tagline && <p className="wk-tagline">{item.tagline}</p>}
        <p className="wk-summary wk-clamp-5">{item.summary}</p>
        <span className="wk-cta">Read case study</span>
      </div>
    </Link>
  );
}

function BentoCard({ item, span }: { item: WorkItem; span: number }) {
  return (
    <Link href={`/work/${item.slug}`} className="wk-card wk-bento" style={{ ["--span" as string]: span, viewTransitionName: `wk-${item.slug}` }}>
      <Frame src={item.image} alt={item.name} />
      <div className="wk-body">
        <Meta item={item} />
        <h3 className={`wk-name${span >= 7 ? " wk-name-lg" : ""}`}>{item.name}</h3>
        {item.tagline && <p className="wk-tagline">{item.tagline}</p>}
        <p className="wk-summary wk-clamp-3">{item.summary}</p>
      </div>
    </Link>
  );
}

function DenseCard({ item }: { item: WorkItem }) {
  return (
    <Link href={`/work/${item.slug}`} className="wk-card wk-dense" style={{ viewTransitionName: `wk-${item.slug}` }}>
      <Frame src={item.image} alt={item.name} ratio="4 / 3" />
      <div className="wk-body wk-body-tight">
        <h3 className="wk-name wk-name-sm">{item.name}</h3>
        {item.tagline && <p className="wk-tagline wk-clamp-2">{item.tagline}</p>}
        {item.year && <p className="wk-meta"><span>{item.year}</span></p>}
      </div>
    </Link>
  );
}

function ListRow({ item }: { item: WorkItem }) {
  return (
    <Link href={`/work/${item.slug}`} className="wk-row" style={{ viewTransitionName: `wk-${item.slug}` }}>
      <Frame src={item.image} alt={item.name} ratio="16 / 10" />
      <div>
        <h3 className="wk-name">{item.name}</h3>
        {item.tagline && <p className="wk-tagline">{item.tagline}</p>}
      </div>
      <p className="wk-summary wk-clamp-3">{item.summary}</p>
    </Link>
  );
}

function Group({ g }: { g: WorkGroup }) {
  const feat = g.layout === "showcase" ? g.items.slice(0, g.featured) : [];
  const rest = g.layout === "showcase" ? g.items.slice(g.featured) : g.items;

  return (
    <section className="wk-group" id={g.id} aria-labelledby={`${g.id}-h`}>
      <header className="wk-group-head">
        <h2 id={`${g.id}-h`}>{g.title}</h2>
        {g.blurb && <p>{g.blurb}</p>}
      </header>

      {feat.length > 0 && (
        <div className="wk-showcase-stack">
          {feat.map((it, i) => (
            <Showcase key={it.slug} item={it} flip={i % 2 === 1} />
          ))}
        </div>
      )}

      {(g.layout === "showcase" || g.layout === "bento") && (
        <div className="wk-bento-grid">
          {(() => {
            const spans = bentoSpans(rest.length);
            return rest.map((it, i) => <BentoCard key={it.slug} item={it} span={spans[i]} />);
          })()}
        </div>
      )}

      {g.layout === "dense" && (
        <div className="wk-dense-grid">
          {rest.map((it) => (
            <DenseCard key={it.slug} item={it} />
          ))}
        </div>
      )}

      {g.layout === "list" && (
        <div className="wk-list">
          {rest.map((it) => (
            <ListRow key={it.slug} item={it} />
          ))}
        </div>
      )}
    </section>
  );
}

export function WorkBrowser({ groups }: { groups: WorkGroup[] }) {
  const [active, setActive] = useState<string>(ALL);
  const total = groups.reduce((n, g) => n + g.items.length, 0);

  // Filter je u adresi (#websites), pa se može podijeliti poveznica na jednu sekciju.
  useEffect(() => {
    const fromHash = () => {
      const h = window.location.hash.slice(1);
      setActive(groups.some((g) => g.id === h) ? h : ALL);
    };
    fromHash();
    window.addEventListener("hashchange", fromHash);
    return () => window.removeEventListener("hashchange", fromHash);
  }, [groups]);

  const choose = (id: string) => {
    const apply = () => {
      setActive(id);
      history.replaceState(null, "", id === ALL ? window.location.pathname : `#${id}`);
    };
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const doc = document as Document & { startViewTransition?: (cb: () => void) => unknown };
    if (!reduce && doc.startViewTransition) doc.startViewTransition(apply);
    else apply();
  };

  const shown = active === ALL ? groups : groups.filter((g) => g.id === active);
  const tabs = [{ id: ALL, label: "All", count: total }, ...groups.map((g) => ({ id: g.id, label: g.label, count: g.items.length }))];

  return (
    <>
      <nav className="wk-filter" aria-label="Filter projects">
        {tabs.map((t) => (
          <button
            key={t.id}
            type="button"
            className="wk-tab"
            aria-pressed={active === t.id}
            onClick={() => choose(t.id)}
          >
            {t.label}
            <span className="wk-tab-count">{t.count}</span>
          </button>
        ))}
      </nav>

      <div className="wk-groups">
        {shown.map((g) => (
          <Group key={g.id} g={g} />
        ))}
      </div>
    </>
  );
}
