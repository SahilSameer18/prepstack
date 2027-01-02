import { Link, useOutletContext } from 'react-router-dom';

export default function BackendMobileOutline({ sections, current }) {
  const { content, topic } = useOutletContext();
  const foundations = topic.slug === 'idempotency' ? [
    { to: '/backend/lessons/transactions', label: 'Transactions and external calls' },
    { to: '/sql/learn/safe-data-changes', label: 'Constraints and safe writes' },
  ] : content.prerequisites || [];
  return <details className="be-mobile-outline">
    <summary>In this lesson</summary>
    <nav aria-label="Mobile lesson sections">{sections.map(([id, label]) => <Link key={id} to={`#${id}`} aria-current={current === id ? 'location' : undefined}>{label}</Link>)}</nav>
    {foundations.length > 0 && <div><strong>Helpful foundations</strong>{foundations.map(item => <Link key={item.to} to={item.to}>{item.label}</Link>)}</div>}
  </details>;
}
