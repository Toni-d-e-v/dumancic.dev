import Link from "next/link";
import { contactEmail, footerWork, social } from "@/content/site";
import { getServices } from "@/content/services";
import { ui } from "@/content/ui";
import { routes, workPath, type Locale } from "@/i18n/routes";

export function Footer({ locale = "en" }: { locale?: Locale }) {
  const t = ui[locale];
  const cols = [
    {
      title: t.footer.studio,
      links: [
        { t: t.nav.home, h: routes.home[locale] },
        { t: t.nav.about, h: routes.about[locale] },
        { t: t.nav.local, h: routes.local[locale] },
        { t: t.nav.contact, h: routes.contact[locale] },
      ],
    },
    {
      title: t.footer.services,
      links: getServices(locale).map((s) => ({ t: s.name, h: routes[s.key][locale] })),
    },
    { title: t.footer.work, links: [...footerWork.map((w) => ({ t: w.t, h: workPath(locale, w.slug) })), { t: t.footer.allWork, h: workPath(locale) }] },
    {
      title: t.footer.connect,
      links: [
        { t: contactEmail, h: social.email },
        { t: "GitHub", h: social.github },
        { t: "LinkedIn", h: social.linkedin },
        { t: "X", h: social.x },
      ],
    },
  ];
  return (
    <footer style={{ padding: "0 24px 32px" }}>
      <div style={{ maxWidth: 1320, margin: "0 auto" }}>
        <div
          style={{
            background:
              "linear-gradient(180deg, #232120 0%, #17100e 60%, #0e0a09 100%)",
            borderRadius: 20,
            padding: "18px clamp(22px,3vw,32px)",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            flexWrap: "wrap",
            gap: 20,
            color: "#F2F1EE",
            boxShadow:
              "inset 0 1px 0 rgba(255,255,255,0.12), inset 0 -1px 1px rgba(0,0,0,0.6), 0 18px 38px -20px rgba(14,14,14,0.45)",
          }}
        >
          <div
            style={{
              fontSize: "clamp(18px,1.8vw,22px)",
              fontWeight: 700,
              letterSpacing: "-0.02em",
              maxWidth: "34ch",
              lineHeight: 1.25,
            }}
          >
            {t.footer.line}
          </div>
          <Link
            href={routes.contact[locale]}
            className="dd-btn-accent"
            style={{
              flex: "none",
              background:
                "linear-gradient(180deg, color-mix(in srgb, var(--accent) 76%, #fff), var(--accent))",
              color: "#fff",
              textDecoration: "none",
              fontWeight: 600,
              fontSize: 15,
              padding: "14px 24px",
              borderRadius: 999,
              boxShadow:
                "inset 0 1px 0 rgba(255,255,255,0.4), 0 8px 20px -10px rgba(232,80,46,0.8)",
            }}
          >
            {t.footer.cta}
          </Link>
        </div>

        <div
          className="dd-grid-footer"
          style={{ padding: "48px 4px 40px" }}
        >
          {cols.map((col) => (
            <div key={col.title}>
              <div
                style={{
                  fontFamily: "var(--font-mono), monospace",
                  fontSize: 12,
                  letterSpacing: "1.5px",
                  textTransform: "uppercase",
                  color: "#6E6A64",
                  marginBottom: 18,
                }}
              >
                {col.title}
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                {col.links.map((lnk) => (
                  <Link
                    key={lnk.t + lnk.h}
                    href={lnk.h}
                    className="dd-link-hover"
                    style={{
                      color: "#3A3833",
                      textDecoration: "none",
                      fontSize: 15,
                      fontWeight: 500,
                    }}
                  >
                    {lnk.t}
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div
          style={{
            borderTop: "1px solid rgba(14,14,14,0.1)",
            paddingTop: 24,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            flexWrap: "wrap",
            gap: 16,
          }}
        >
          <span
            style={{
              fontFamily: "var(--font-mono), monospace",
              fontSize: 13,
              color: "#6E6A64",
            }}
          >
            © 2026 Toni Dumančić · {t.footer.place}
          </span>
          <span
            style={{
              fontFamily: "var(--font-mono), monospace",
              fontSize: 13,
              color: "#6E6A64",
            }}
          >
            {t.footer.built}
          </span>
        </div>

        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/dumancic-logo.svg"
          alt="dumancic.dev"
          style={{
            display: "block",
            width: "100%",
            maxWidth: 1320,
            height: "auto",
            marginTop: 28,
            filter: "brightness(0)",
          }}
        />
      </div>
    </footer>
  );
}
