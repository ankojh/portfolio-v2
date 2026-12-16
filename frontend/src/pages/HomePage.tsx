import { AskAnkit } from "@/components/AskAnkit";
import { Link } from "@/components/site/Link";
import { ResumeLink } from "@/components/site/SiteChrome";
import { HeroFlow } from "@/components/visuals/HeroFlow";
import { VisualPanel } from "@/components/visuals/ProductVisuals";
import { about, education, experience, projects } from "@/content/site";
import { workCases } from "@/content/caseStudies";
import { profile } from "@/data/profile";

/*
 * The homepage is a gallery at night: shipped work in Room I, projects from the desk in
 * Room II, the person in Room III, then a conversation. Every product scene sits on a lit
 * plinth and keeps its own interactions, so a label links out rather than wrapping it.
 */
const [valuation, license, ...alsoShipped] = workCases;
const roomOne = [valuation, license];

function Walk({ to, children, quiet = false }: { to: string; children: string; quiet?: boolean }) {
  return <Link to={to} className={quiet ? "walk walk--quiet" : "walk"}><span>{children}</span><span aria-hidden="true">→</span></Link>;
}

export function HomePage({ onError }: { onError: (message: string) => void }) {
  return (
    <main id="main" className="page-width">
      <section className="g-hero" aria-labelledby="intro-heading">
        <div className="g-hero-intro">
          <p className="kicker">Product · Applied AI · Workflow software</p>
          <h1 id="intro-heading" className="serif">Ankit <em>Ojha</em></h1>
          <div className="g-hero-copy">
            <p>Requests pour in, and agents can now build almost anything in an afternoon. What matters is choosing <b>what’s worth building</b>, making sure people can use it well, and learning from how they do.</p>
            <p>I’ve spent <b>nine years</b> in that loop, building workflow software at <b>Pulley, Mochi Health and Zoho</b>.</p>
            <a href="#work" className="walk"><span>Walk through the work</span><span aria-hidden="true">↓</span></a>
          </div>
        </div>
        <figure className="night-lit g-hero-portrait">
          <div className="frame"><img src={profile.photoUrl} width={560} height={560} alt="Ankit Ojha by the Golden Gate Bridge" /></div>
          <figcaption>Me, by the Golden Gate.</figcaption>
        </figure>
        <HeroFlow />
      </section>

      <section id="work" aria-labelledby="room-one">
        <div className="room-head"><h2 id="room-one" className="serif">Room I · Shipped</h2><span>Decisions I helped ship, with the results they moved</span></div>
        <div className="room1">
          {roomOne.map((item) => (
            <article key={item.id} className="exhibit">
              <div className="night-lit"><VisualPanel visual={item.visual} /></div>
              <div className="wall-label">
                <h3><Link to={item.href!}>{item.name}</Link></h3>
                <span className="meta">{item.meta.split(" · ")[0]}</span>
                <p>{item.short}</p>
                <Walk to={item.href!}>Enter the case study</Walk>
              </div>
            </article>
          ))}
        </div>
        <p className="kicker also-kicker">Also shipped</p>
        <div className="shipped-more swipe-row" aria-label="Also shipped">
          {alsoShipped.map((item) => (
            <article key={item.id} className="exhibit">
              <div className="night-lit"><VisualPanel visual={item.visual} /></div>
              <div className="wall-label">
                <h3><Link to={item.href!}>{item.name}</Link></h3>
                <span className="meta">{item.meta.split(" · ")[0]}</span>
                <p>{item.short}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section id="desk" aria-labelledby="room-two">
        <div className="room-head"><h2 id="room-two" className="serif">Room II · On my desk</h2><span>Questions I turned into prototypes</span><span className="room-swipe">Swipe through the room →</span></div>
        <div className="room2 swipe-row">
          {projects.map((project) => (
            <article key={project.slug} className="exhibit">
              <div className="night-lit"><VisualPanel visual={project.homeVisual} /></div>
              <div className="wall-label">
                <h3><Link to={project.href!}>{project.name}</Link></h3>
                <span className="meta">{project.filters[project.filters.length - 1]}</span>
                {project.recognition && <p className="honor">{project.recognition}</p>}
                <p>{project.pitch}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section id="about" aria-labelledby="about-heading">
        <div className="room-head"><h2 className="serif">Room III · The person</h2><span>Behind the work</span></div>
        <div className="room3">
          <div className="about-copy">
            <h2 id="about-heading" className="serif">Closer to the problem.<br /><em>Still close to the build.</em></h2>
            <p>At <b>Pulley</b>, I worked with product and design on new products. At <b>Mochi Health</b>, I joined discovery with operations and introduced the analytics the team used to decide what to fix next. That’s the work I want to do more of.</p>
            <p>I’m moving into product management as someone who has built, shipped and maintained the software. I care whether a decision makes sense for the person using it, and what it takes to make it real.</p>
            <ResumeLink className="walk walk--quiet"><span>The longer story, in my résumé</span><span aria-hidden="true">↓</span></ResumeLink>
          </div>
          <div className="about-history">
            <div className="timeline">
              {experience.filter((item) => item.title).map((item) => (
                <div key={item.org}><span>{item.years}</span><h3>{item.org}</h3><p>{item.focus}</p></div>
              ))}
              <div><span>Now</span><h3>{education.institution}</h3><p>{education.degree}, in progress</p></div>
            </div>
            <p className="about-aside">{about.personal}</p>
          </div>
        </div>
      </section>

      <section id="ask" className="g-contact" aria-labelledby="contact-heading">
        <div className="g-contact-copy">
          <h2 id="contact-heading" className="serif">Let’s talk about<br /><em>the hard part.</em></h2>
          <p>I’m looking for product management roles in workflow software and applied AI. If your team is untangling a difficult problem, I’d love to compare notes.</p>
          <div className="g-contact-links">
            <a className="btn-ink" href={`mailto:${profile.socials.email}`}>Email me ↗</a>
            <a href={profile.socials.linkedin} target="_blank" rel="noreferrer">LinkedIn ↗</a>
            <a href={profile.socials.github} target="_blank" rel="noreferrer">GitHub ↗</a>
          </div>
        </div>
        <div className="g-chat"><AskAnkit onError={onError} /></div>
      </section>
    </main>
  );
}
