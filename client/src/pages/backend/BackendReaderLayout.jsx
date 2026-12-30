import { Link, NavLink, Outlet, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight } from '@phosphor-icons/react';
import { availableBackendTopics, backendTopics, backendTopicPath } from '../../data/backend/catalog';
import { backendLessons } from '../../data/backend/content';
import { sources as idempotencySources } from '../../data/backend/lesson';

export default function BackendReaderLayout() {
  const { slug } = useParams();
  const topic = backendTopics.find(item => item.slug === slug);
  const content = slug === 'idempotency' ? { sources: idempotencySources } : backendLessons[slug];
  if (topic?.status !== 'available' || !content) return <section className="be-page-heading">
    <p className="be-breadcrumb">Backend Engineering</p><h1>This lesson isn’t available.</h1>
    <p className="be-lead">Choose an available lesson from the curriculum. Unfinished topics are shown as outlines.</p>
    <Link className="be-button be-secondary" to="/backend/curriculum">Back to the curriculum <ArrowRight /></Link>
  </section>;
  const index = availableBackendTopics.findIndex(item => item.slug === slug);
  const previous = availableBackendTopics[index - 1];
  const next = availableBackendTopics[index + 1];
  const path = backendTopicPath(slug);
  const peers = backendTopics.filter(item => item.groupId === topic.groupId);
  return <div className="be-reader-layout">
    <aside className="be-reader-side"><Link to="/backend/curriculum">All learning groups <ArrowRight /></Link><p>{topic.groupTitle}</p>
      {peers.map(item => item.slug === slug ? <strong key={item.id}>{item.title}</strong> : item.status === 'available' ? <Link key={item.id} to={backendTopicPath(item.slug)}>{item.title}</Link> : <span key={item.id}>{item.title} · outline</span>)}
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
