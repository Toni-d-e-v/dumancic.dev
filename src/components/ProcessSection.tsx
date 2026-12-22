import { Reveal } from "@/components/Reveal";
import { Aurora } from "@/components/Aurora";
import { calendarLink, engagements } from "@/content/site";
import type { HomeText } from "@/content/home";
import { ProcessTimeline } from "@/components/ProcessTimeline";

export function ProcessSection({ t, contactHref }: { t: HomeText["process"]; contactHref: string }) {
  return (
    <section id="process" className="dd-section dd-gap">
      <div className="pr-panel">
        <Aurora variant="dark" seed={3} />
        <div className="pr-grid">
          <div className="pr-intro">
            <Reveal>
              <div className="pr-eyebrow">
                <span>+</span> {t.eyebrow}
              </div>
              <h2 className="pr-title">{t.title}</h2>
              <p className="pr-lead">
                {t.lead}
              </p>
              <ul className="pr-promises">
                {t.promises.map((p) => (
                  <li key={p}>
                    <svg viewBox="0 0 16 16" aria-hidden="true">
                      <path d="M3.5 8.5l3 3 6-7" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                    {p}
                  </li>
                ))}
              </ul>
              <a href={calendarLink} target="_blank" rel="noopener noreferrer" className="pr-cta dd-btn-accent">
                {t.cta}
                <span aria-hidden="true">↗</span>
              </a>
            </Reveal>
          </div>

          <ProcessTimeline steps={t.steps} get={t.get} />
        </div>
      </div>

      <div className="pr-engage">
        {t.engagements.map((e, i) => (
          <Reveal key={e.title} delay={i * 80}>
            <article className="pr-engage-card">
              <span className="pr-engage-fit">{t.bestFor} · {e.fit}</span>
              <h3>{e.title}</h3>
              <p>{e.desc}</p>
              <div className="pr-engage-foot">
                {engagements[i].from ? <span className="pr-engage-from">{engagements[i].from}</span> : <span />}
                <a href={contactHref} className="pr-engage-link">
                  {t.discuss} <span aria-hidden="true">→</span>
                </a>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
