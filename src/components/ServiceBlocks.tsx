import Link from "next/link";
import { getImageProps } from "next/image";
import { FaqAccordion } from "@/components/FaqAccordion";
import { Reveal } from "@/components/Reveal";
import { getService, type Faq, type Point } from "@/content/services";
import { ui } from "@/content/ui";
import { routes, workPath, type Locale, type ServiceKey } from "@/i18n/routes";
import { getPost } from "@/lib/posts";
import { splitTitle } from "@/lib/work";

export function Section({ title, note, children }: { title: string; note?: string; children: React.ReactNode }) {
  return (
    <section className="sv-sec">
      <Reveal>
        <h2 className="sv-h2">{title}</h2>
        {note && <p className="sv-note">{note}</p>}
        {children}
      </Reveal>
    </section>
  );
}

export function PointCards({ items }: { items: Point[] }) {
  return (
    <div className="sv-cards">
      {items.map((p) => (
        <div key={p.t} className="sv-card">
          <h3>{p.t}</h3>
          <p>{p.d}</p>
        </div>
      ))}
    </div>
  );
}

export function Steps({ items }: { items: Point[] }) {
  return (
    <ol className="sv-steps">
      {items.map((p) => (
        <li key={p.t}>
          <h3>{p.t}</h3>
          <p>{p.d}</p>
        </li>
      ))}
    </ol>
  );
}

/** Kartice projekata. Slug kojeg (još) nema u content/work se preskače. */
export function ProofCards({ locale, items }: { locale: Locale; items: { slug: string; text: string; title?: string }[] }) {
  const t = ui[locale].service;
  return (
    <div className="sv-proof">
      {items.flatMap(({ slug, text, title }) => {
        const post = getPost("work", slug, locale);
        if (!post) return [];
        const { name } = splitTitle(post.metadata.title);
        const src = post.metadata.images[0];
        const img = src
          ? getImageProps({ src, alt: "", width: 640, height: 400, sizes: "(min-width: 760px) 440px, 92vw", loading: "lazy" }).props
          : undefined;
        return [
          <Link key={slug} href={workPath(locale, slug)} className="sv-proof-card">
            {/* eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text */}
            {img && <img {...img} />}
            <span className="sv-proof-body">
              <span className="sv-proof-name">{title ?? name}</span>
              <span className="sv-proof-text">{text}</span>
              <span className="sv-proof-cta">
                {t.read}
                <span className="sr-only">: {name}</span> <span aria-hidden="true">→</span>
              </span>
            </span>
          </Link>,
        ];
      })}
    </div>
  );
}

export function ServiceLinks({ locale, keys }: { locale: Locale; keys: readonly ServiceKey[] }) {
  return (
    <div className="sv-cards">
      {keys.map((k) => {
        const s = getService(locale, k);
        return (
          <Link key={k} href={routes[k][locale]} className="sv-card sv-card-link">
            <h3>{s.name}</h3>
            <p>{s.card}</p>
            <span aria-hidden="true">→</span>
          </Link>
        );
      })}
    </div>
  );
}

export function FaqBlock({ title, faqs }: { title: string; faqs: Faq[] }) {
  return (
    <section className="sv-sec">
      <Reveal>
        <h2 className="sv-h2">{title}</h2>
      </Reveal>
      <FaqAccordion faqs={faqs} />
    </section>
  );
}
