import { workPath, type Locale } from "@/i18n/routes";
import Link from "next/link";
import { Reveal } from "@/components/Reveal";
import { Aurora } from "@/components/Aurora";
import type { Award, FeaturedAward } from "@/content/site";

const mono = "var(--font-mono), monospace";

/** Plain award card — used for the full, ordered record on the About page. */
function AwardCard({ award, index, locale }: { award: Award; index: number; locale: Locale }) {
  const body = (
    <div
      style={{
        height: "100%",
        background: "linear-gradient(180deg, #242120 0%, #131110 60%, #080706 100%)",
        color: "#F2F1EE",
        borderRadius: 22,
        padding: 30,
        display: "flex",
        flexDirection: "column",
        gap: 14,
        position: "relative",
        overflow: "hidden",
        boxShadow:
          "inset 0 1px 0 rgba(255,255,255,0.13), inset 0 -1px 1px rgba(0,0,0,0.6), 0 14px 30px -16px rgba(14,14,14,0.45)",
      }}
    >
      <Aurora variant="dark" seed={index + 1} count={5} />
      <div style={{ position: "relative", display: "flex", alignItems: "center", gap: 10 }}>
        <span
          style={{
            flex: "none",
            width: 38,
            height: 38,
            borderRadius: 10,
            background: "rgba(255,255,255,0.07)",
            border: "1px solid rgba(255,255,255,0.12)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            color: "var(--accent-2)",
            fontSize: 17,
          }}
        >
          ★
        </span>
        <span
          style={{
            fontFamily: mono,
            fontSize: 12,
            letterSpacing: "1px",
            textTransform: "uppercase",
            color: "var(--accent-2)",
          }}
        >
          {award.title}
        </span>
      </div>
      <h3
        style={{
          position: "relative",
          fontSize: 19,
          fontWeight: 700,
          letterSpacing: "-0.01em",
          lineHeight: 1.25,
          margin: "6px 0 0",
        }}
      >
        {award.place}
      </h3>
      <p style={{ position: "relative", color: "#A29D95", fontSize: 14, lineHeight: 1.5, margin: 0 }}>
        {award.meta}
      </p>
    </div>
  );

  if (award.slug) {
    return (
      <Link href={workPath(locale, award.slug)} style={{ textDecoration: "none", color: "inherit", display: "block", height: "100%" }}>
        {body}
      </Link>
    );
  }

  return body;
}

/** Full, ordered record of every award — used on the About page. */
export function AwardsGrid({ awards, locale = "en" }: { awards: Award[]; locale?: Locale }) {
  return (
    <div className="dd-grid-awards">
      {awards.map((aw, i) => (
        <Reveal key={aw.title + aw.place + aw.meta} delay={i * 70}>
          <AwardCard award={aw} index={i} locale={locale} />
        </Reveal>
      ))}
    </div>
  );
}

function EntryRow({ entry, compact, locale }: { entry: FeaturedAward["entries"][number]; compact: boolean; locale: Locale }) {
  const content = (
    <div
      style={{
        position: "relative",
        display: "flex",
        alignItems: compact ? "center" : "flex-start",
        justifyContent: "space-between",
        gap: 10,
      }}
    >
      <div style={{ minWidth: 0 }}>
        <div
          style={{
            fontWeight: 700,
            fontSize: compact ? 17 : "clamp(20px,2vw,26px)",
            letterSpacing: "-0.01em",
            lineHeight: 1.25,
          }}
        >
          {entry.place}
        </div>
        <div style={{ color: "#A29D95", fontSize: compact ? 14 : 15, lineHeight: 1.5, marginTop: compact ? 4 : 6 }}>
          {entry.meta}
        </div>
      </div>
      {entry.slug && (
        <span style={{ flex: "none", color: "#F2F1EE", fontSize: compact ? 16 : 18, opacity: 0.7 }}>↗</span>
      )}
    </div>
  );

  if (entry.slug) {
    return (
      <Link
        href={workPath(locale, entry.slug)}
        className="dd-award-entry-link"
        style={{ textDecoration: "none", color: "inherit", display: "block" }}
      >
        {content}
      </Link>
    );
  }
  return content;
}

/** One of the 4 headline boxes on the homepage — org-specific, logo up top. */
function FeaturedAwardCard({ award, index, cta, locale }: { award: FeaturedAward; index: number; cta: string; locale: Locale }) {
  const compact = award.entries.length > 1;
  const singleSlug = !compact ? award.entries[0]?.slug : undefined;

  const body = (
    <div
      className={compact ? undefined : "dd-award-card"}
      style={{
        height: "100%",
        background: "linear-gradient(180deg, #242120 0%, #131110 60%, #080706 100%)",
        color: "#F2F1EE",
        borderRadius: 24,
        padding: "clamp(24px,3vw,32px)",
        display: "flex",
        flexDirection: "column",
        gap: 18,
        position: "relative",
        overflow: "hidden",
        boxShadow:
          "inset 0 1px 0 rgba(255,255,255,0.13), inset 0 -1px 1px rgba(0,0,0,0.6), 0 0 0 1px rgba(232,80,46,0.4), 0 18px 40px -16px rgba(232,80,46,0.35)",
      }}
    >
      <span
        aria-hidden="true"
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: 3,
          background: "linear-gradient(90deg, transparent, var(--accent), transparent)",
        }}
      />
      <Aurora variant="dark" seed={index + 1} count={6} />

      <div style={{ position: "relative", display: "flex", alignItems: "center", gap: 12 }}>
        {award.logo ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={award.logo}
            alt={award.org}
            className={`dd-award-logo${award.logoInvert ? " dd-award-logo--invert" : ""}`}
          />
        ) : (
          <span
            style={{
              flex: "none",
              width: 38,
              height: 38,
              borderRadius: 10,
              background: "rgba(255,255,255,0.07)",
              border: "1px solid rgba(255,255,255,0.12)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "var(--accent-2)",
              fontSize: 17,
            }}
          >
            ★
          </span>
        )}
        <span
          style={{
            fontFamily: mono,
            fontSize: 12,
            letterSpacing: "1px",
            textTransform: "uppercase",
            color: "var(--accent-2)",
          }}
        >
          {award.org}
        </span>
      </div>

      <div
        style={{
          position: "relative",
          display: "flex",
          flexDirection: "column",
          gap: compact ? 18 : 6,
        }}
      >
        {award.entries.map((entry, i) => (
          <div
            key={entry.place + entry.meta}
            style={
              compact && i > 0
                ? { paddingTop: 18, borderTop: "1px solid rgba(255,255,255,0.1)" }
                : undefined
            }
          >
            {/* cijela kartica je link kad ima jedan zapis; link u linku je neispravan HTML */}
            <EntryRow entry={singleSlug ? { ...entry, slug: undefined } : entry} compact={compact} locale={locale} />
          </div>
        ))}
      </div>

      {award.description && (
        <p style={{ position: "relative", color: "#D8D4CD", fontSize: 14, lineHeight: 1.6, margin: 0 }}>
          {award.description}
        </p>
      )}

      {!compact && singleSlug && (
        <span
          style={{
            position: "relative",
            marginTop: "auto",
            display: "inline-flex",
            alignItems: "center",
            gap: 8,
            alignSelf: "flex-start",
            background: "#F2F1EE",
            color: "#0E0E0E",
            fontSize: 13,
            fontWeight: 600,
            padding: "10px 16px",
            borderRadius: 999,
          }}
        >
          {cta}
          <span style={{ fontSize: 15 }}>↗</span>
        </span>
      )}
    </div>
  );

  if (!compact && singleSlug) {
    return (
      <Link href={workPath(locale, singleSlug)} style={{ textDecoration: "none", color: "inherit", display: "block", height: "100%" }}>
        {body}
      </Link>
    );
  }

  return body;
}

/** The 4 headline boxes on the homepage. */
export function FeaturedAwardsGrid({ awards, cta, locale = "en" }: { awards: FeaturedAward[]; cta: string; locale?: Locale }) {
  return (
    <div className="dd-grid-awards-featured">
      {awards.map((aw, i) => (
        <Reveal key={aw.org} delay={i * 90}>
          <FeaturedAwardCard award={aw} index={i} cta={cta} locale={locale} />
        </Reveal>
      ))}
    </div>
  );
}
