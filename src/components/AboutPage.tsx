import { Fragment } from "react";
import { JsonLd } from "@/components/JsonLd";
import { SocialIcons } from "@/components/SocialIcons";
import { aboutPage, media, press } from "@/content/pages";
import { ui } from "@/content/ui";
import type { Locale } from "@/i18n/routes";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { Reveal } from "@/components/Reveal";
import { ExperienceTimeline } from "@/components/ExperienceTimeline";
import { AwardsGrid } from "@/components/Awards";
import { about, person, stack, contactEmail, awards } from "@/content/site";
import { getWorkCount } from "@/lib/posts";

const mono = "var(--font-mono), monospace";

/** `h`: naslov sekcije u strukturi dokumenta, isti izgled. */
function Eyebrow({ children, h }: { children: React.ReactNode; h?: boolean }) {
  const Tag = h ? "h2" : "div";
  return (
    <Tag
      style={{
        fontFamily: mono,
        fontSize: 12,
        letterSpacing: "2.5px",
        textTransform: "uppercase",
        color: "#6E6A64",
        display: "flex",
        alignItems: "center",
        gap: 9,
        fontWeight: 400,
        margin: 0,
      }}
    >
      <span style={{ color: "var(--accent)" }}>+</span> {children}
    </Tag>
  );
}

const dateLocale: Record<Locale, string> = { en: "en-GB", hr: "hr-HR", de: "de-DE" };

export function AboutPage({ locale, jsonLd }: { locale: Locale; jsonLd: unknown }) {
  const t = aboutPage[locale];
  const en = locale === "en";
  const skills = en ? about.skills : t.skillItems.map((x) => ({ title: x.t, description: x.d }));
  const fmt = new Intl.DateTimeFormat(dateLocale[locale], { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
  return (
    <div style={{ background: "var(--bg)", color: "var(--ink)", minHeight: "100vh" }}>
      <JsonLd data={jsonLd} />
      <Nav workCount={getWorkCount()} locale={locale} page="about" />
      <main
        className="dd-section"
        style={{ maxWidth: 980, paddingTop: "clamp(36px,8vw,64px)", paddingBottom: "var(--section-gap)" }}
      >
        {/* Intro */}
        <Reveal className="dd-about-head">
          <div
            style={{
              background:
                "linear-gradient(180deg, #232120 0%, #121110 60%, #070706 100%)",
              borderRadius: 24,
              padding: 14,
              boxShadow:
                "inset 0 1px 0 rgba(255,255,255,0.14), inset 0 -1px 1px rgba(0,0,0,0.6), 0 16px 34px -16px rgba(14,14,14,0.5)",
              alignSelf: "start",
            }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={person.avatar}
              alt={person.name}
              width={552}
              height={552}
              style={{
                width: "100%",
                aspectRatio: "1/1",
                objectFit: "cover",
                objectPosition: "center 18%",
                borderRadius: 18,
                display: "block",
              }}
            />
          </div>
          <div>
            <div style={{ marginBottom: 18 }}>
              <Eyebrow>{t.eyebrow}</Eyebrow>
            </div>
            <h1
              style={{
                fontSize: "clamp(34px,4.6vw,56px)",
                fontWeight: 700,
                letterSpacing: "-0.03em",
                lineHeight: 1.05,
                margin: "0 0 20px",
              }}
            >
              {person.name}
            </h1>
            <p style={{ fontSize: 18, lineHeight: 1.6, color: "#605C56", margin: "0 0 26px" }}>
              {en ? about.intro : t.intro}
            </p>
            <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
              <a
                href={about.calendarLink}
                target="_blank"
                rel="noopener noreferrer"
                className="dd-btn-accent"
                style={{
                  background:
                    "linear-gradient(180deg, color-mix(in srgb, var(--accent) 76%, #fff), var(--accent))",
                  color: "#fff",
                  textDecoration: "none",
                  fontWeight: 600,
                  fontSize: 15,
                  padding: "13px 24px",
                  borderRadius: 999,
                  boxShadow: "inset 0 1px 0 rgba(255,255,255,0.4), 0 10px 24px -12px rgba(232,80,46,0.8)",
                }}
              >
                {ui[locale].nav.call}
              </a>
              <a
                href={`mailto:${contactEmail}`}
                style={{
                  background: "#fff",
                  color: "#0E0E0E",
                  textDecoration: "none",
                  fontWeight: 600,
                  fontSize: 15,
                  padding: "13px 24px",
                  borderRadius: 999,
                  border: "1px solid rgba(14,14,14,0.12)",
                }}
              >
                {t.email}
              </a>
            </div>
          </div>
        </Reveal>

        {/* Experience */}
        <section style={{ marginTop: 72 }}>
          <Reveal>
            <div style={{ marginBottom: 28 }}>
              <Eyebrow h>{t.experience}</Eyebrow>
              {t.experienceNote && <p className="sv-note">{t.experienceNote}</p>}
            </div>
          </Reveal>
          <ExperienceTimeline experiences={about.experiences} />
        </section>

        {/* Recognition */}
        <section id="awards" style={{ marginTop: 64 }}>
          <Reveal>
            <div style={{ marginBottom: 28 }}>
              <Eyebrow h>{t.awards}</Eyebrow>
            </div>
          </Reveal>
          <AwardsGrid awards={awards} locale={locale} />
        </section>

        {/* Mediji i nastupi */}
        <section id="press" style={{ marginTop: 64 }}>
          <Reveal>
            <Eyebrow h>{t.press}</Eyebrow>
            <p className="sv-note">{t.pressText}</p>
            {[
              { title: t.mediaTitle, items: media },
              { title: t.articlesTitle, items: press },
            ].map((group) => (
              <Fragment key={group.title}>
                <h3 className="sv-stack-title">{group.title}</h3>
                <ul className="sv-press">
                  {group.items.map((x) => (
                    <li key={x.url}>
                      <a href={x.url} target="_blank" rel="noopener noreferrer" lang={x.lang ?? "hr"}>
                        {x.title} <span aria-hidden="true">↗</span>
                      </a>
                      <span>
                        {x.outlet} · <time dateTime={x.date}>{fmt.format(new Date(x.date))}</time>
                        {x.note && ` · ${x.note[locale]}`}
                      </span>
                    </li>
                  ))}
                </ul>
              </Fragment>
            ))}
            <h3 className="sv-stack-title">{t.events}</h3>
            <ul className="sv-bullets">
              {t.eventItems.map((x) => (
                <li key={x}>{x}</li>
              ))}
            </ul>
            <h3 className="sv-stack-title">{t.profiles}</h3>
            <div className="sv-profiles">
              <SocialIcons />
            </div>
          </Reveal>
        </section>

        {/* Skills */}
        <section style={{ marginTop: 64 }}>
          <Reveal>
            <div style={{ marginBottom: 28 }}>
              <Eyebrow h>{t.skills}</Eyebrow>
            </div>
          </Reveal>
          <div className="dd-about-skills">
            {skills.map((s, i) => (
              <Reveal key={s.title} delay={i * 80}>
                <div
                  style={{
                    height: "100%",
                    background: "#fff",
                    border: "1px solid rgba(14,14,14,0.07)",
                    borderRadius: 20,
                    padding: 26,
                    boxShadow: "0 6px 20px -10px rgba(14,14,14,0.12)",
                  }}
                >
                  <h3 style={{ fontSize: 18, fontWeight: 700, margin: "0 0 10px" }}>{s.title}</h3>
                  <p style={{ color: "#605C56", fontSize: 15, lineHeight: 1.6, margin: 0 }}>
                    {s.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginTop: 28 }}>
              {stack.map((tech) => (
                <span
                  key={tech}
                  style={{
                    fontFamily: mono,
                    fontSize: 13,
                    color: "#3A3833",
                    background: "#F4F1ED",
                    border: "1px solid rgba(14,14,14,0.07)",
                    padding: "7px 13px",
                    borderRadius: 999,
                  }}
                >
                  {tech}
                </span>
              ))}
            </div>
          </Reveal>
        </section>

      </main>
      <Footer locale={locale} />
    </div>
  );
}
