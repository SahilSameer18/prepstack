import { useState } from 'react';
import { Link } from 'react-router-dom';
import { reasoningActivities } from './activities';

const choices = [
  { id: 'new', title: 'I’m new to solving problems.', text: 'I’m learning to follow loops, positions and small examples.', reason: 'Start with one small decision at a time. The foundations guide explains how to read a question and trace an example.', titleNext: 'Reading a problem and tracing code', path: '/dsa/thinking/foundations', action: 'Start with foundations' },
  { id: 'basics', title: 'I know the basics, but get stuck.', text: 'I can write a simple solution, but choosing an approach is hard.', reason: 'Try an optional short check, then use its feedback to choose what to practise. It does not measure your whole ability.', titleNext: 'Find a useful starting point', action: 'Try a starting check' },
  { id: 'practice', title: 'I want interview practice.', text: 'I want to choose an approach without being told its name.', reason: 'Mixed practice combines different problem types. Explain the clues, then check the steps you chose.', titleNext: 'Choose your own approach', path: '/dsa/practice', action: 'Choose a practice session' },
];

export default function ThinkingStart() {
  const [selected, setSelected] = useState('new');
  const bridges = reasoningActivities.filter(activity => activity.kind === 'bridge');
  const diagnostic = reasoningActivities.find(activity => activity.mode === 'diagnostic');
  const current = choices.find(choice => choice.id === selected);
  return <article className="dt-start-page"><Link className="dt-back" to="/dsa/thinking">← All topics</Link><h1>Start where you are.</h1><p className="dt-intro">You do not need to know every algorithm. Choose what you need today; you can change direction at any time.</p>
    <fieldset className="dt-start-choices"><legend className="sr-only">Choose your starting point</legend>{choices.map(choice => <label key={choice.id} data-selected={selected === choice.id}><input type="radio" name="starting-point" value={choice.id} checked={selected === choice.id} onChange={() => setSelected(choice.id)} /><span><strong>{choice.title}</strong><span>{choice.text}</span></span></label>)}</fieldset>
    <section className="dt-start-recommendation" aria-live="polite"><p className="dt-small-label">A useful next step</p><h2>{current.titleNext}</h2><p>{current.reason}</p><Link className="dt-primary amber-specular-button" to={current.path || (diagnostic ? `/dsa/practice/${diagnostic.id}` : '/dsa/thinking/foundations')}>{current.action} →</Link></section>
    <div className="dt-actions"><Link className="dt-inline-action" to="/dsa/thinking#thinking-topics">Browse all topics →</Link><a className="dt-inline-action" href="#thinking-bridges">Check my basics ↓</a></div>
    <section id="thinking-bridges"><h2 className="dt-topic-heading">Small building blocks</h2><p className="dt-subtle">Skip what you already understand. These are short reasoning refreshers, not a programming course.</p><ol className="dt-bridge-list">{bridges.map(activity => <li key={activity.id}><div><h3>{activity.title}</h3><p>{activity.prompt}</p></div><Link to={`/dsa/practice/${activity.id}`} className="dt-inline-action">Try this →</Link></li>)}</ol></section>
  </article>;
}
