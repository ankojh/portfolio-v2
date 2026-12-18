const requests = [
  "Bulk export", "SSO", "Faster reports", "Undo a change", "Slack alerts", "Audit log",
  "AI summary", "Custom fields", "Mobile app", "Approvals", "Reminders", "API access",
];

const agentRows = 5;

export function HeroFlow() {
  return (
    <figure className="flow" aria-labelledby="flow-title">
      <div className="flow-head">
        <h2 id="flow-title" className="serif">How I work</h2>
        <span>I take products from the first user conversation through launch and the next release.</span>
      </div>
      <div className="flow-stage night-lit" aria-hidden="true">
        <div className="flow-requests">
          {requests.map((label, i) => (
            <span key={label} className="flow-req" style={{ ["--i" as string]: i, ["--row" as string]: i % 6, ["--pile" as string]: Math.floor(i / 6) }}>{label}</span>
          ))}
        </div>
        <div className="flow-gate">
          <svg viewBox="0 0 60 100" preserveAspectRatio="none"><path d="M0 4 L30 44 L60 44 M0 96 L30 56 L60 56" /></svg>
          <span className="flow-chosen" />
        </div>
        <div className="flow-agents">
          {Array.from({ length: agentRows }, (_, row) => (
            <div key={row} className="flow-agent" style={{ ["--row" as string]: row }}>
              <i className="flow-bot" />
              <span><b /><b /><b /><b /></span>
              <em>✓</em>
            </div>
          ))}
        </div>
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
          <li><b>Discover</b><span>I watch users work and ask where they get stuck.</span></li>
          <li><b>Decide</b><span>I weigh impact against effort and choose what to build first.</span></li>
          <li><b>Build and ship</b><span>I prototype, write code, and ship with designers and engineers.</span></li>
          <li><b>Learn and improve</b><span>I use feedback and usage data to find and fix what’s getting in the way.</span></li>
        </ol>
      </figcaption>
    </figure>
  );
}
