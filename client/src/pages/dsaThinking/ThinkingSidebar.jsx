import { useId, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { CaretDown } from '@phosphor-icons/react';
import { THINKING_TOPICS, TOPIC_GROUPS, topicPath, topicGuidePath, guidePath } from './thinkingCatalog';

// Public navigation preferences only. Keep deliberate choices while moving
// between guides; a reload starts with the current topic revealed again.
const topicPreferences = new Map();

export default function ThinkingSidebar({ area, patternId }) {
  const { hash } = useLocation();
  const id = useId();
  const [choices, setChoices] = useState(() => new Map(topicPreferences));
  const [mobileOpen, setMobileOpen] = useState(false);
  const buttons = useRef(new Map());
  const mobileButton = useRef(null);
  function expanded(topic) {
    return choices.has(topic.id) ? choices.get(topic.id) : area?.id === topic.id;
  }
  function setExpanded(topic, value) {
    topicPreferences.set(topic.id, value);
    setChoices(previous => new Map(previous).set(topic.id, value));
  }
  function closeOnEscape(event, topic) {
    if (event.key !== 'Escape') return;
    event.stopPropagation();
    setExpanded(topic, false);
    buttons.current.get(topic.id)?.focus();
  }
  return <>
    <div className="dt-mobile-topics"><button ref={mobileButton} type="button" aria-expanded={mobileOpen} aria-controls={`${id}-sidebar`} onClick={() => setMobileOpen(value => !value)}>Topics <CaretDown aria-hidden="true" /></button><span>{area?.title || 'All topics'}</span></div>
    <aside id={`${id}-sidebar`} className="dt-sidebar" data-mobile-open={mobileOpen} onKeyDown={event => {
      if (event.key === 'Escape') { setMobileOpen(false); mobileButton.current?.focus(); }
    }}>
      <Link to="/dsa/thinking" className="dt-sidebar-brand">← DSA Thinking</Link>
      <p>Choose a topic, or expand its approaches.</p>
      {patternId && <nav aria-label="Guide sections" className="dt-guide-sections"><a href="#guide-approach">Understand the approach</a><a href="#worked-example-heading">Walk through an example</a><a href="#guide-baseline">Try the simple way</a><a href="#subpatterns-heading">Conditions and variations</a><a href="#guide-practice">Try it yourself</a><a href="#guide-sources">Sources</a></nav>}
      <nav aria-label="DSA topics"><ul><li><Link className="dt-foundations-link" to={guidePath('foundations')} aria-current={patternId === 'foundations' ? 'page' : undefined} onClick={() => setMobileOpen(false)}>Foundations</Link></li>
        {THINKING_TOPICS.map(topic => {
          const open = expanded(topic);
          const panel = `${id}-${topic.id}`;
          const links = [...new Map(topic.groups.flatMap(group => TOPIC_GROUPS[group].links).map(link => [`${link.guide}:${link.variation || ''}`, link])).values()];
          return <li key={topic.id} onKeyDown={event => closeOnEscape(event, topic)}>
            <div className="dt-topic-nav-row"><Link to={topicPath(topic.id)} aria-current={area?.id === topic.id && !patternId ? 'page' : undefined} onClick={() => setMobileOpen(false)}>{topic.title}</Link><button type="button" ref={node => { if (node) buttons.current.set(topic.id,node); else buttons.current.delete(topic.id); }} aria-label={`${open ? 'Collapse' : 'Expand'} ${topic.title} subtopics`} aria-expanded={open} aria-controls={panel} onClick={() => setExpanded(topic,!open)}><CaretDown aria-hidden="true" /></button></div>
            <div id={panel} className="dt-subtopics" data-expanded={open} aria-hidden={!open} inert={!open}><div><ul className="dt-sidebar-guides">{links.map(link => {
              const current = area?.id === topic.id && patternId === link.guide && (link.variation ? hash === `#subpattern-${link.variation}` : !hash.startsWith('#subpattern-'));
              return <li key={`${link.guide}:${link.variation || ''}`}><Link to={topicGuidePath(link,topic.id)} aria-current={current ? 'page' : undefined} onClick={() => setMobileOpen(false)}>{link.label}</Link></li>;
            })}</ul></div></div>
          </li>;
        })}
      </ul></nav>
    </aside>
  </>;
}
