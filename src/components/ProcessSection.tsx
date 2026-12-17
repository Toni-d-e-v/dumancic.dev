import { Reveal } from "@/components/Reveal";
import { Aurora } from "@/components/Aurora";
import { calendarLink, engagements } from "@/content/site";
import { ProcessTimeline } from "@/components/ProcessTimeline";

const promises = ["Reply within 24 hours", "Scope, timeline & price in writing", "You can steer at every check-in"];

export function ProcessSection() {
  return (
    <section id="process" className="dd-section dd-gap">
      <div className="pr-panel">
        <Aurora variant="dark" seed={3} />
        <div className="pr-grid">
          <div className="pr-intro">
            <Reveal>
              <div className="pr-eyebrow">
                <span>+</span> How we work
              </div>
              <h2 className="pr-title">No surprises, from first call to launch.</h2>
              <p className="pr-lead">
                You know the scope, the timeline and the price before a single line of code is written.
              </p>
              <ul className="pr-promises">
                {promises.map((p) => (
                  <li key={p}>
                    <svg viewBox="0 0 16 16" aria-hidden="true">
                      <path d="M3.5 8.5l3 3 6-7" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                    {p}
                  </li>
                ))}
              </ul>
              <a href={calendarLink} target="_blank" rel="noopener noreferrer" className="pr-cta dd-btn-accent">
                Start with a discovery call
                <span aria-hidden="true">↗</span>
              </a>
            </Reveal>
          </div>

          <ProcessTimeline />
        </div>
      </div>

      <div className="pr-engage">
        {engagements.map((e, i) => (
          <Reveal key={e.title} delay={i * 80}>
            <article className="pr-engage-card">
              <span className="pr-engage-fit">Best for · {e.fit}</span>
              <h3>{e.title}</h3>
              <p>{e.desc}</p>
              <div className="pr-engage-foot">
                {e.from ? <span className="pr-engage-from">{e.from}</span> : <span />}
                <a href="/#contact" className="pr-engage-link">
                  Discuss this <span aria-hidden="true">→</span>
                </a>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
