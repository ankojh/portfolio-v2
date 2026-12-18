import { Braces, Check, FlaskConical, FileCheck2, ListChecks, PanelsTopLeft, Rocket } from "lucide-react";

const discoveryInputs = [
  "Interviews", "Usage", "Tickets", "Reviews", "Surveys", "Drop-offs",
  "Workarounds", "Sales calls", "Retention", "Requests", "Churn", "Adoption",
];

const agentTasks = [
  { name: "UI", icon: PanelsTopLeft },
  { name: "API", icon: Braces },
  { name: "Tests", icon: FlaskConical },
];

function AgentPaths({ merge = false }: { merge?: boolean }) {
  return (
    <svg className={merge ? "agent-paths agent-merge" : "agent-paths"} viewBox="0 0 100 100" preserveAspectRatio="none">
      {["M0 50C55 50 45 1 100 1", "M0 50H100", "M0 50C55 50 45 99 100 99"].map(d => (
        <g key={d}>
          <path d={d} />
          <path className="agent-trace" d={d} pathLength="100" />
        </g>
      ))}
    </svg>
  );
}

function AgentBuild() {
  return (
    <div className="flow-agents">
      <div className="agent-pipeline">
        <AgentPaths />
        <div className="agent-tasks">
          <span><span className="agent-action">Build with </span>AI agents</span>
          {agentTasks.map(({ name, icon: Icon }) => (
            <div key={name} className="agent-task">
              <Icon size={15} />
              {name}
              <Check size={13} />
            </div>
          ))}
        </div>
        <AgentPaths merge />
        <div className="agent-node agent-review"><FileCheck2 size={17} /><span>Review</span></div>
        <div className="release-line" />
        <div className="agent-node agent-ship"><Rocket size={17} /><span>Ship</span></div>
      </div>
    </div>
  );
}

export function HeroFlow() {
  return (
    <figure className="flow" aria-labelledby="flow-title">
      <div className="flow-head">
        <h2 id="flow-title" className="serif">How I work</h2>
        <span>I take products from the first user conversation through launch and the next release.</span>
      </div>
      <div className="flow-stage night-lit" aria-hidden="true">
        <div className="flow-requests">
          {discoveryInputs.map((label, i) => (
            <span key={label} className="flow-req" style={{ ["--i" as string]: i, ["--row" as string]: i % 6, ["--pile" as string]: Math.floor(i / 6) }}>{label}</span>
          ))}
        </div>
        <div className="flow-gate">
          <svg className="flow-funnel" viewBox="0 0 60 100" preserveAspectRatio="none"><path d="M0 4 L30 44 L60 44 M0 96 L30 56 L60 56" /></svg>
          <span className="flow-chosen" />
          <div className="agent-node flow-plan"><ListChecks size={17} /><span>Plan</span></div>
        </div>
        <AgentBuild />
        <div className="flow-users">
          <div className="flow-app">
            <div className="flow-app-bar"><i /><i /><i /></div>
            <div className="flow-app-body">
              <b /><b /><b />
              <svg className="flow-cursor" viewBox="0 0 20 24">
                <path d="M2 2v18l5-5 3.5 7 4-2-3.6-7.1H18Z" />
              </svg>
            </div>
          </div>
          <div className="flow-people"><i /><i /><i /><i /><i /></div>
        </div>
        <div className="flow-loop"><i /><span>Feedback</span></div>
      </div>
      {/* The steps line up under the four parts of the picture above. */}
      <figcaption>
        <ol className="flow-steps">
          <li><b>Discover</b><span>I interview customers to understand the problem behind a request. Then I use product data to see how widespread it is.</span></li>
          <li><b>Decide and plan</b><span>I weigh impact against effort and scope the first release.</span></li>
          <li><b>Build, review and ship</b><span>I split the build across AI coding agents, review their code, test the product, and ship it.</span></li>
          <li><b>Learn and improve</b><span>I use feedback and usage data to find and fix what’s getting in the way.</span></li>
        </ol>
      </figcaption>
    </figure>
  );
}
