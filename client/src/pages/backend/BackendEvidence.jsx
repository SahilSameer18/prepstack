import { useId } from 'react';

export function EventFlow({ text }) {
  const steps = text.split(/\s*→\s*|\n/).map(value => value.trim()).filter(Boolean);
  return <div className="be-event-flow"><p className="sr-only">{text}</p><ol aria-hidden="true">{steps.map((value, index) => <li key={`${index}-${value}`}><span>{value}</span></li>)}</ol></div>;
}

export function ReplayExchange() {
  const arrow = useId().replaceAll(':', '');
  return <svg className="be-replay-exchange" viewBox="0 0 330 240" role="img" aria-label="An event is delivered again after its acknowledgement is lost. Illustrative local fixture.">
    <defs><marker id={arrow} viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="m1 1 8 4-8 4" fill="none" stroke="currentColor" /></marker></defs>
    <rect x="10" y="10" width="110" height="35" rx="4" /><rect x="210" y="10" width="110" height="35" rx="4" /><text x="65" y="33">Producer</text><text x="265" y="33">Worker</text>
    <path d="M65 45v185M265 45v185" /><path d="M65 88h200M65 204h200" markerEnd={`url(#${arrow})`} /><path d="M265 146H65" className="be-ack-lost" markerEnd={`url(#${arrow})`} />
    <text x="165" y="76">Deliver event e1</text><text x="165" y="134">Acknowledgement lost</text><text x="165" y="192">Deliver e1 again</text><path className="be-ack-lost" d="m154 139 14 14m0-14-14 14" />
  </svg>;
}

export default function BackendEvidence({ artifacts }) {
  const timeline = artifacts.find(item => /timeline/i.test(item.label));
  return <div className="be-evidence-layout">
    {timeline && <figure className="be-evidence-timeline"><figcaption>{timeline.label}</figcaption><EventFlow text={timeline.text} /></figure>}
    <div className="be-evidence-cards">{artifacts.filter(item => item !== timeline).map(artifact => <figure className="be-evidence-card" key={artifact.label}><figcaption>{artifact.label}</figcaption>{/implementation|context|responses|evidence|configuration|database contract|observed completion|stream state/i.test(artifact.label) ? <pre tabIndex={0}><code>{artifact.text}</code></pre> : <p>{artifact.text}</p>}</figure>)}</div>
  </div>;
}
