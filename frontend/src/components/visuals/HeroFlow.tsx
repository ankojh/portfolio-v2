/*
 * The hero's argument as a moving picture: requests pour in and pile up at a narrow gate,
 * one gets through, agents build it in parallel within the same beat, people use it, and
 * what they do flows back as feedback into the next decision. The decision is the
 * bottleneck. Everything runs on the scenes' 4.8s beat (SCENE_DURATION), and reduced
 * motion shows one still frame of the same story.
 */
const requests = [
  "Bulk export", "SSO", "Faster reports", "Undo a change", "Slack alerts", "Audit log",
  "AI summary", "Custom fields", "Mobile app", "Approvals", "Reminders", "API access",
];

const agentRows = 5;

export function HeroFlow() {
  return (
    <figure className="flow" aria-label="Illustration: many requests arrive and queue at a narrow decision point. One gets through, several agents build it at once, people start using it, and their feedback returns to the next decision.">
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
            <div className="flow-app-body"><b /><b /><b /><span className="flow-cursor" /></div>
          </div>
          <div className="flow-people"><i /><i /><i /><i /><i /></div>
        </div>
        <div className="flow-loop"><i /><span>Feedback</span></div>
      </div>
      <figcaption className="flow-labels">
        <span>Requests pour in</span>
        <span className="flow-label-gate">Deciding</span>
        <span>Agents build in minutes</span>
        <span>People use it, and tell us</span>
      </figcaption>
    </figure>
  );
}
