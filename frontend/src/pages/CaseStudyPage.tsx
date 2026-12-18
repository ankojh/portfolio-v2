import { Link } from "@/components/site/Link";
import { VisualPanel } from "@/components/visuals/ProductVisuals";
import { type CaseStudy, caseStudies } from "@/content/caseStudies";
import { profile } from "@/data/profile";

const numerals = ["I.", "II.", "III.", "IV.", "V.", "VI."];

/** "Valuation Platform: from days to about two hours" → a name and a sentence beneath it. */
function splitTitle(title: string) {
  const [name, ...rest] = title.split(": ");
  if (!rest.length) return { name: title, subtitle: null };
  const line = rest.join(": ");
  return { name, subtitle: `${line.charAt(0).toUpperCase()}${line.slice(1)}${/[.!?]$/.test(line) ? "" : "."}` };
}

export function CaseStudyPage({ study }: { study: CaseStudy }) {
  const { name, subtitle } = splitTitle(study.title);
  const shipped = study.room === "shipped";
  const index = caseStudies.indexOf(study);
  const next = caseStudies[(index + 1) % caseStudies.length];
  const nextName = splitTitle(next.title).name;

  return (
    <main id="main" className="page-width case">
      <Link to={shipped ? "/#work" : "/#desk"} className="case-back">← Back to {shipped ? "shipped work" : "my desk"}</Link>

      <header className="case-head">
        <div>
          <p className="kicker">{shipped ? "Shipped work" : "On my desk"} · {study.meta}</p>
          <h1 className="serif">{name}{subtitle && <em>{subtitle}</em>}</h1>
        </div>
        <dl className="plaque">
          <div><dt>My part</dt><dd>{study.role}</dd></div>
          <div><dt>Status</dt><dd>{study.status}</dd></div>
          {study.recognition && <div><dt>Recognition</dt><dd className="honor">{study.recognition}</dd></div>}
          {study.stack && <div><dt>Built with</dt><dd>{study.stack}</dd></div>}
        </dl>
      </header>

      <figure>
        <div className="night-lit case-stage"><VisualPanel visual={study.visual} /></div>
        <figcaption className="case-caption">{/production/i.test(study.caption) ? study.caption : `${study.caption}. Not production UI.`}</figcaption>
      </figure>

      {study.figures && (
        <section className="case-figures" aria-label="Results">
          {study.figures.map((figure) => <div key={figure.value}><b>{figure.value}</b><span>{figure.label}</span></div>)}
        </section>
      )}

      <section className="case-row" aria-labelledby="question-label">
        <p id="question-label" className="kicker">The question</p>
        <p className="case-question">{study.question}</p>
      </section>

      <section className="case-row" aria-label="Framing">
        <p className="kicker">{shipped ? "Before" : "The idea"}</p>
        <div className="case-pair">
          <div><h2>{study.summaryLabel}</h2><p>{study.summary}</p></div>
          <div><h2>{study.betLabel}</h2><p>{study.bet}</p></div>
        </div>
      </section>

      <section className="case-row" aria-labelledby="decisions-label">
        <p id="decisions-label" className="kicker">The decisions</p>
        <div>
          {study.decisions.map((decision, i) => (
            <article className="decision" key={decision.title}>
              <span className="decision-num" aria-hidden="true">{numerals[i] ?? `${i + 1}.`}</span>
              <h3>{decision.title}</h3>
              <p>{decision.detail}</p>
              <p className="tradeoff"><b>The tradeoff</b>{decision.tradeoff}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="case-row" aria-label="Evidence">
        <p className="kicker">Honestly</p>
        <div className="case-trio">
          <div><h2>What I can point to</h2><p>{study.evidence}</p></div>
          <div><h2>What this doesn’t prove</h2><p>{study.limits}</p></div>
          <div><h2>What I’d measure next</h2><p>{study.next}</p></div>
        </div>
      </section>

      <section className="case-end" aria-label="Next project and contact">
        <div className="case-next">
          <span className="kicker">{next.room === "shipped" ? "Next case study" : "Next on my desk"}</span>
          <Link to={`/work/${next.slug}`}>{nextName} →</Link>
          <p>{next.meta}</p>
          {(study.sourceUrl || study.tryHref) && (
            <div className="case-links">
              {study.sourceUrl && <a href={study.sourceUrl} target="_blank" rel="noreferrer" className="walk walk--quiet"><span>View the source on GitHub</span><span aria-hidden="true">↗</span></a>}
              {study.tryHref && <Link to={study.tryHref} className="walk walk--quiet"><span>Try Ask Ankit</span><span aria-hidden="true">→</span></Link>}
            </div>
          )}
        </div>
        <div className="case-talk">
          <h2>Let’s talk about<br /><em>the hard part.</em></h2>
          <div><Link to="/#ask">Ask my notes</Link><a className="btn-ink" href={`mailto:${profile.socials.email}`}>Email me ↗</a></div>
        </div>
      </section>
    </main>
  );
}
