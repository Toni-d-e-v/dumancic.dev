"use client";

import { getImageProps } from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import type { WorkLayout } from "@/content/site";
import { workText } from "@/content/work";
import type { Locale } from "@/i18n/routes";

export type WorkItem = {
  href: string;
  slug: string;
  name: string;
  tagline?: string;
  summary: string;
  image?: string;
  tag?: string;
  year?: string;
  industries?: string[];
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
function Frame({ src, alt, ratio = "16 / 10", sizes, eager }: { src?: string; alt: string; ratio?: string; sizes: string; eager?: boolean }) {
  const main = src
    ? getImageProps({ src, alt, width: 1600, height: 1000, sizes, ...(eager ? { priority: true } : { loading: "lazy" as const }) }).props
    : undefined;
  // zamućena pozadina: dovoljna je najmanja veličina
  const fill = src ? getImageProps({ src, alt: "", width: 32, height: 20, loading: "lazy" }).props : undefined;
  return (
    <div className="wk-frame" style={{ aspectRatio: ratio }}>
      {main && fill && (
        <>
          {/* eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text */}
          <img {...fill} style={undefined} className="wk-frame-fill" aria-hidden />
          {/* eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text */}
          <img {...main} style={undefined} className="wk-frame-img" />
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

function Showcase({ item, flip, eager, cta }: { item: WorkItem; flip: boolean; eager: boolean; cta: string }) {
  return (
    <Link href={item.href} className={`wk-card wk-showcase${flip ? " wk-flip" : ""}`}>
      <Frame src={item.image} alt={item.name} sizes="(min-width: 900px) 640px, 92vw" eager={eager} />
      <div className="wk-showcase-text">
        <Meta item={item} />
        <h3 className="wk-name wk-name-xl">{item.name}</h3>
        {item.tagline && <p className="wk-tagline">{item.tagline}</p>}
        <p className="wk-summary wk-clamp-5">{item.summary}</p>
        <span className="wk-cta">{cta}</span>
      </div>
    </Link>
  );
}

function BentoCard({ item, span }: { item: WorkItem; span: number }) {
  return (
    <Link href={item.href} className="wk-card wk-bento" style={{ ["--span" as string]: span }}>
      <Frame src={item.image} alt={item.name} sizes={`(min-width: 1000px) ${span * 105}px, (min-width: 700px) 46vw, 92vw`} />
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
    <Link href={item.href} className="wk-card wk-dense">
      <Frame src={item.image} alt={item.name} ratio="4 / 3" sizes="(min-width: 540px) 300px, 92vw" />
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
    <Link href={item.href} className="wk-row">
      <Frame src={item.image} alt={item.name} ratio="16 / 10" sizes="(min-width: 760px) 280px, 92vw" />
      <div>
        <h3 className="wk-name">{item.name}</h3>
        {item.tagline && <p className="wk-tagline">{item.tagline}</p>}
      </div>
      <p className="wk-summary wk-clamp-3">{item.summary}</p>
    </Link>
  );
}

function Group({ g, cta }: { g: WorkGroup; cta: string }) {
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
            <Showcase key={it.slug} item={it} flip={i % 2 === 1} eager={i === 0} cta={cta} />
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

const slugify = (s: string) => s.toLowerCase().replace(/&/g, "and").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

export function WorkBrowser({ groups, locale }: { groups: WorkGroup[]; locale: Locale }) {
  const t = workText[locale];
  const [active, setActive] = useState<string>(ALL);
  const [industry, setIndustry] = useState<string>(ALL);

  // Industrije s brojem projekata, najčešće prve.
  const industries = (() => {
    const count = new Map<string, number>();
    groups.forEach((g) => g.items.forEach((it) => it.industries?.forEach((i) => count.set(i, (count.get(i) ?? 0) + 1))));
    return [...count.entries()].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0])).map(([label, n]) => ({ id: slugify(label), label, n }));
  })();

  // Filteri su u adresi (/work?industry=web3#websites), pa se može podijeliti poveznica.
  useEffect(() => {
    const fromUrl = () => {
      const h = window.location.hash.slice(1);
      setActive(groups.some((g) => g.id === h) ? h : ALL);
      const q = new URLSearchParams(window.location.search).get("industry") ?? "";
      setIndustry(industries.some((i) => i.id === q) ? q : ALL);
    };
    fromUrl();
    window.addEventListener("hashchange", fromUrl);
    return () => window.removeEventListener("hashchange", fromUrl);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [groups]);

  const writeUrl = (sec: string, ind: string) => {
    const q = ind === ALL ? "" : `?industry=${ind}`;
    history.replaceState(null, "", `${window.location.pathname}${q}${sec === ALL ? "" : `#${sec}`}`);
  };

  // Stari rezultat kratko izblijedi, pa novi uđe u kaskadi. Bez view
  // transitiona: kartice tada lete preko naslova sekcija s pozicije na poziciju.
  const rootRef = useRef<HTMLDivElement>(null);
  const [phase, setPhase] = useState<"idle" | "out">("idle");
  const [run, setRun] = useState(0);
  const transition = (apply: () => void) => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const settle = () => {
      apply();
      setRun((n) => n + 1);
      setPhase("idle");
      // ako je vrh rezultata iznad ekrana, vrati se na njega (ispod sticky filtera)
      const el = rootRef.current;
      if (el) {
        const top = el.getBoundingClientRect().top + window.scrollY - 150;
        if (window.scrollY > top) window.scrollTo({ top, behavior: reduce ? "auto" : "smooth" });
      }
    };
    if (reduce) return settle();
    setPhase("out");
    window.setTimeout(settle, 160);
  };

  const choose = (id: string) =>
    transition(() => {
      setActive(id);
      writeUrl(id, industry);
    });

  const chooseIndustry = (id: string) =>
    transition(() => {
      const next = industry === id ? ALL : id;
      setIndustry(next);
      writeUrl(active, next);
    });

  const label = industries.find((i) => i.id === industry)?.label;
  const filtered = groups
    .map((g) => (label ? { ...g, items: g.items.filter((it) => it.industries?.includes(label)) } : g))
    .filter((g) => g.items.length);
  const total = filtered.reduce((n, g) => n + g.items.length, 0);

  const shown = active === ALL ? filtered : filtered.filter((g) => g.id === active);
  const tabs = [
    { id: ALL, label: t.all, count: total },
    ...groups.map((g) => ({ id: g.id, label: g.label, count: filtered.find((f) => f.id === g.id)?.items.length ?? 0 })),
  ];

  return (
    <>
      <nav className="wk-filter" aria-label={t.filterType}>
        {tabs.map((tab) => (
          <button
            key={tab.id}
            type="button"
            className="wk-tab"
            aria-pressed={active === tab.id}
            disabled={tab.count === 0 && active !== tab.id}
            onClick={() => choose(tab.id)}
          >
            {tab.label}
            <span className="wk-tab-count">{tab.count}</span>
          </button>
        ))}
      </nav>

      {industries.length > 1 && (
        <div className="wk-industry" role="group" aria-label={t.filterIndustry}>
          <span className="wk-industry-label">{t.industry}</span>
          {industries.map((i) => (
            <button
              key={i.id}
              type="button"
              className="wk-chip"
              aria-pressed={industry === i.id}
              onClick={() => chooseIndustry(i.id)}
            >
              {i.label}
            </button>
          ))}
          {industry !== ALL && (
            <button type="button" className="wk-chip-clear" onClick={() => chooseIndustry(industry)}>
              {t.clear}
            </button>
          )}
        </div>
      )}

      <div ref={rootRef} key={run} className={`wk-groups wk-anim${phase === "out" ? " is-out" : ""}`}>
        {shown.length ? (
          shown.map((g) => <Group key={g.id} g={g} cta={t.read} />)
        ) : (
          <p className="wk-empty">
            {t.empty(label ?? "")}{" "}
            <button type="button" className="wk-chip-clear" onClick={() => choose(ALL)}>
              {t.showAll}
            </button>
          </p>
        )}
      </div>
    </>
  );
}
