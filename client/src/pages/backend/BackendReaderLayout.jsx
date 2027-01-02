import { useState } from 'react';
import { Link, NavLink, Outlet, useLocation, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, CaretDown } from '@phosphor-icons/react';
import { availableBackendTopics, backendTopics, backendTopicPath } from '../../data/backend/catalog';
import { backendLessons } from '../../data/backend/content';
import { lessonSections, sources as idempotencySources } from '../../data/backend/lesson';
import { useActiveHeading } from '../../hooks/useActiveHeading';

export default function BackendReaderLayout() {
  const [expanded, setExpanded] = useState({});
  const { slug } = useParams();
  const { pathname, hash } = useLocation();
  const sourceView = pathname.endsWith('/sources');
  const topic = backendTopics.find(item => item.slug === slug);
  const content = slug === 'idempotency' ? { sources: idempotencySources } : backendLessons[slug];
  const currentSection = useActiveHeading(slug === 'idempotency' ? lessonSections.map(([id]) => id) : (content?.sections || []).map(section => section.id));
  if (topic?.status !== 'available' || !content) return <section className="be-page-heading">
    <p className="be-breadcrumb">Backend Engineering</p><h1>This lesson isn’t available.</h1>
    <p className="be-lead">This address does not match an available lesson. Choose a topic from the curriculum.</p>
    <Link className="be-button be-secondary" to="/backend/curriculum">Back to the curriculum <ArrowRight /></Link>
  </section>;
  const index = availableBackendTopics.findIndex(item => item.slug === slug);
  const previous = availableBackendTopics[index - 1];
  const next = availableBackendTopics[index + 1];
  const path = backendTopicPath(slug);
  const peers = backendTopics.filter(item => item.groupId === topic.groupId);
  return <div className="be-reader-layout">
    <aside className="be-reader-side"><Link to="/backend/curriculum">All learning groups <ArrowRight /></Link><p>{sourceView ? 'Sources' : topic.groupTitle}</p>
      {sourceView && <nav className="be-source-navigation" aria-label="Lesson sources">{content.sources.map(source => <Link key={source.id} to={`${path}/sources#${source.id}`} aria-current={hash === `#${source.id}` ? 'location' : undefined}>{source.title}</Link>)}</nav>}
      {!sourceView && peers.map(item => {
        const sections = item.slug === 'idempotency' ? lessonSections : backendLessons[item.slug]?.sections.map(section => [section.id, section.title]) || [];
        const open = expanded[item.slug] ?? item.slug === slug;
        return <div className="be-side-topic" key={item.id}><div><Link to={backendTopicPath(item.slug)} aria-current={item.slug === slug ? 'page' : undefined}>{item.title}</Link>{sections.length > 0 && <button type="button" aria-label={`${open ? 'Collapse' : 'Expand'} ${item.title} sections`} aria-expanded={open} aria-controls={`be-outline-${item.slug}`} onClick={() => setExpanded(current => ({ ...current, [item.slug]: !(current[item.slug] ?? item.slug === slug) }))}><CaretDown aria-hidden="true" /></button>}</div>{open && <nav id={`be-outline-${item.slug}`} aria-label={`${item.title} sections`}>{sections.map(([id, label]) => <Link key={id} aria-current={item.slug === slug && id === currentSection ? 'location' : undefined} to={`${backendTopicPath(item.slug)}#${id}`}>{label}</Link>)}</nav>}</div>;
      })}
      {content.prerequisites?.length > 0 && <><p>Helpful foundations</p>{content.prerequisites.map(item => <Link key={item.to} to={item.to}>{item.label} <ArrowRight /></Link>)}</>}
      {slug === 'idempotency' && <><p>Helpful foundations</p><Link to="/backend/lessons/transactions">Transactions and external calls <ArrowRight /></Link><Link to="/sql/learn/safe-data-changes">Constraints and safe writes <ArrowRight /></Link></>}
    </aside>
    <div className="be-reader-content"><nav className="be-reader-tools" aria-label={`${slug === 'idempotency' ? 'Idempotency' : topic.title} lesson views`}>
      <NavLink to={path} end>Read</NavLink><NavLink to={`${path}/practice`}>Practice this idea</NavLink><NavLink to={`${path}/sources`}>Sources</NavLink>
    </nav><Outlet key={slug} context={{ topic, content, path }} />
      <nav className="be-topic-pagination" aria-label="Previous and next backend topics">
        {previous ? <Link to={backendTopicPath(previous.slug)}><ArrowLeft /><span>Previous<strong>{previous.title}</strong></span></Link> : <Link to="/backend/curriculum">View the curriculum</Link>}
        {next && <Link to={backendTopicPath(next.slug)}><span>Next<strong>{next.title}</strong></span><ArrowRight /></Link>}
      </nav>
    </div>
  </div>;
}
