import { Link, useParams } from 'react-router-dom';
import { ArrowRight } from '@phosphor-icons/react';
import cases from '../../data/backend/serviceCases.json';
import { backendTopics, backendTopicPath } from '../../data/backend/catalog';
import { TopicPractice } from './BackendPractice';
import { ReplayExchange } from './BackendEvidence';

export default function BackendCases() {
  const featured = cases.find(item => item.slug === 'worker-replay');
  return <article className="be-page-heading">
    <p className="be-breadcrumb">Backend Engineering / Service work</p>
    <h1>Practice on a service that can fail.</h1>
    <p className="be-lead">Eight small service investigations. Read the ticket, inspect the evidence, make a local change and defend the result.</p>
    <p className="be-caption">Invented service fixtures, realistic boundaries. No cloud account or paid tools. The optional starter tests initially fail; implement one case at a time. No work is saved in your account.</p>
    {featured && <section className="be-case-feature"><div><p className="be-breadcrumb">Service investigation</p><h2>{featured.title}</h2><p>{featured.summary}</p><Link className="be-button" to={`/backend/practice/${featured.slug}`}>Investigate case <ArrowRight aria-hidden="true" /></Link></div><figure className="be-incident-log"><figcaption>{featured.evidence[1].label}</figcaption><p>{featured.evidence[1].text}</p><small>{featured.evidence[0].text}</small></figure><ReplayExchange /></section>}
    <div className="be-start-grid">
      {cases.map((item, index) => item === featured ? null : <Link key={item.id} className="be-start-link" to={`/backend/practice/${item.slug}`}>
        <span>{String(index + 1).padStart(2, '0')}</span><div><h2>{item.title}</h2><p>{item.summary}</p></div><ArrowRight />
      </Link>)}
    </div>
    <Link className="be-back" to="/backend/curriculum">Return to the learning path <ArrowRight /></Link>
  </article>;
}

export function BackendServiceCase() {
  const { slug } = useParams();
  const item = cases.find(candidate => candidate.slug === slug);
  if (!item) return <section className="be-page-heading"><h1>This case isn’t available.</h1><Link className="be-button" to="/backend/practice">Choose a service case <ArrowRight /></Link></section>;
  const topicLinks = item.topics.map(topicSlug => backendTopics.find(topic => topic.slug === topicSlug));
  return <>
    <TopicPractice key={item.slug} topic={{ title: 'Service work' }} task={item.task} path="/backend/practice"
      title={item.title} backLabel="All service cases" sourcePath={`${backendTopicPath(item.topics[0])}/sources`}
      evidence={item.evidence} relatedLessons={topicLinks} />
    <section className="be-quiet-panel" aria-label="Local service-work files">
      <h2>Make the change locally</h2>
      <p>The bundle contains the ticket data, incomplete starter, one reference implementation and focused tests. Start with the failing fixture; inspect the reference after your attempt.</p>
      <figure className="be-code"><figcaption>From the extracted folder · Node 24+</figcaption><pre tabIndex={0}><code>{item.verification.command}</code></pre></figure>
      <a className="be-button be-secondary" href="/backend/downloads/service-work.zip" download>Download starter, tests and reference <ArrowRight /></a>
      <p className="be-caption">Only local tests run. Read the README for the real-database checks and the limits of the included provider/transaction doubles.</p>
    </section>
  </>;
}
