import { useId } from 'react';
import { requestEvent } from '../../data/backend/lesson';

// Both views are projections of the same deterministic requestEvent model.
export default function RequestSequence({ step, protectedRetry }) {
  const arrow = useId().replaceAll(':', '');
  const messages = [
    [90, 125, 385, 'Create order request'],
    [140, 385, 645, 'Commit order'],
    [190, 385, 125, 'Reply lost'],
    [240, 125, 385, 'Retry intended action'],
    [290, 385, protectedRetry ? 125 : 645, protectedRetry ? 'Recorded outcome' : 'Second order'],
  ];
  return <div className="be-request-sequence">
    <svg viewBox="0 0 770 325" role="img" aria-label={`Request lifecycle, event ${step + 1} of 5: ${requestEvent(step, protectedRetry).title}`}>
      <defs><marker id={arrow} viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="m1 1 8 4-8 4" fill="none" stroke="currentColor" strokeWidth="1.5" /></marker></defs>
      {['Client', 'Service', 'Database'].map((actor, index) => <g key={actor} className="be-sequence-actor"><rect x={60 + index * 260} y="10" width="130" height="40" rx="6" /><text x={125 + index * 260} y="36">{actor}</text><path d={`M${125 + index * 260} 50v265`} className="be-lifeline" /></g>)}
      {messages.map(([y, from, to, label], index) => index <= step && <g key={index} className="be-sequence-message" data-active={index === step} data-lost={index === 2}>
        <path d={`M${from} ${y}H${to}`} markerEnd={`url(#${arrow})`} />
        <text x={(from + to) / 2} y={y - 12}>{index + 1}. {label}</text>
        {index === 2 && <path d={`m245 ${y - 8} 16 16m0-16-16 16`} className="be-lost-cross" />}
      </g>)}
    </svg>
    <ol className="be-request-timeline" aria-label="Request lifecycle timeline">
      {messages.map((_, index) => <li key={index} aria-current={index === step ? 'step' : undefined} data-reached={index <= step}><span aria-hidden="true">{index + 1}</span>{requestEvent(index, protectedRetry).title}</li>)}
    </ol>
  </div>;
}
