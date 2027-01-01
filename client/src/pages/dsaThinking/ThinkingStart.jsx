import { Link } from 'react-router-dom';
import { reasoningActivities } from './activities';

export default function ThinkingStart() {
  const bridges = reasoningActivities.filter(activity => activity.kind === 'bridge');
  const diagnostics = reasoningActivities.filter(activity => activity.mode === 'diagnostic');
  return <article className="dt-start-page"><Link className="dt-back" to="/dsa/thinking">← All topics</Link><h1>Start with what you need.</h1><p className="dt-intro">You do not have to read everything in order. Try a small example, refresh a basic idea or go straight to a topic.</p>
    <div className="dt-entry-options"><section><h2>I’m new to solving problems.</h2><p>Start with positions, values and small decisions. No code editor is needed for these checks.</p><a className="dt-secondary" href="#thinking-bridges">Refresh the basics ↓</a></section><section><h2>I know the basics, but get stuck.</h2><p>Try a short starting check. It can suggest something useful to practise; it cannot measure your whole ability.</p>{diagnostics[0] && <Link className="dt-secondary" to={`/dsa/practice/${diagnostics[0].id}`}>Try a starting check →</Link>}</section><section><h2>I want to choose a topic.</h2><p>Find the kind of problem you want to work on. Open a shared guide, or try a question without a pattern label.</p><Link className="dt-secondary" to="/dsa/thinking#thinking-topics">Browse topics →</Link></section></div>
    <section id="thinking-bridges"><h2>Small building blocks</h2><p className="dt-subtle">Skip what you already understand. These are short reasoning refreshers, not a programming course.</p><ol className="dt-bridge-list">{bridges.map(activity => <li key={activity.id}><div><h3>{activity.title}</h3><p>{activity.prompt}</p></div><Link to={`/dsa/practice/${activity.id}`} className="dt-inline-action">Try this →</Link></li>)}</ol></section>
    <Link to="/dsa/thinking/foundations" className="dt-secondary">Read the foundations guide →</Link>
  </article>;
}
