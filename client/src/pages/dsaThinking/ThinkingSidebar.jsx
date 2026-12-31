import { Link } from 'react-router-dom';
import { THINKING_TOPICS, TOPIC_GROUPS, topicPath, topicGuidePath } from './thinkingCatalog';

export default function ThinkingSidebar({ area, patternId }) {
  return <aside className="dt-sidebar">
    <Link to="/dsa/thinking" className="dt-sidebar-brand">← DSA Thinking</Link>
    <p>Core approaches and how to choose them.</p>
    <nav aria-label="DSA topics"><ul>{THINKING_TOPICS.map(topic => <li key={topic.id}>
      {area?.id === topic.id ? <details key={topic.id} open>
        <summary>{topic.title}</summary>
        <ul className="dt-sidebar-guides"><li><Link to={topicPath(topic.id)} aria-current={!patternId ? 'page' : undefined}>Overview</Link></li>{topic.groups.flatMap(id => TOPIC_GROUPS[id].links).map(link => <li key={`${link.guide}:${link.variation || ''}`}><Link to={topicGuidePath(link, topic.id)} aria-current={patternId === link.guide && !link.variation ? 'page' : undefined}>{link.label}</Link></li>)}</ul>
      </details> : <Link to={topicPath(topic.id)}>{topic.title}<span aria-hidden="true">›</span></Link>}
    </li>)}</ul></nav>
  </aside>;
}
