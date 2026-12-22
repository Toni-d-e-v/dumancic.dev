import { Reveal } from "@/components/Reveal";
import { contactEmail } from "@/content/site";
import { ui } from "@/content/ui";
import type { Locale } from "@/i18n/routes";

/** Činjenice o studiju na jednom mjestu: tko, gdje, što, za koga, čime, kako do nas. */
export function Overview({ locale }: { locale: Locale }) {
  const t = ui[locale].overview;
  return (
    <section id="studio" className="dd-section dd-section--narrow dd-gap">
      <Reveal>
        <h2 className="sv-h2">{t.title}</h2>
        <p className="sv-p">{t.what}</p>
        <dl className="sv-facts">
          {t.rows.map(([k, v]) => (
            <div key={k}>
              <dt>{k}</dt>
              <dd>{v}</dd>
            </div>
          ))}
          <div>
            <dt>{t.contact}</dt>
            <dd>
              <a href={`mailto:${contactEmail}`}>{contactEmail}</a>
            </dd>
          </div>
        </dl>
      </Reveal>
    </section>
  );
}
