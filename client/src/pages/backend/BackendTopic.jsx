import { useEffect, useState } from 'react';
import { Link, useLocation, useOutletContext } from 'react-router-dom';
import { ArrowRight } from '@phosphor-icons/react';
import { useActiveHeading } from '../../hooks/useActiveHeading';
import IdempotencyLesson from './BackendLesson';
import MechanismTrace from './MechanismTrace';
import BackendMobileOutline from './BackendMobileOutline';

export default function BackendTopic() {
  const { topic, content, path } = useOutletContext();
  if (topic.slug === 'idempotency') return <IdempotencyLesson />;
  return <TopicArticle key={topic.slug} topic={topic} content={content} path={path} />;
}

function TopicArticle({ topic, content, path }) {
  const { hash } = useLocation();
  const ids = content.sections.map(section => section.id);
  const current = useActiveHeading(ids);
  useEffect(() => {
    if (!hash || !content.sections.some(section => `#${section.id}` === hash)) return;
    const frame = requestAnimationFrame(() => document.getElementById(hash.slice(1))?.scrollIntoView({ block: 'start' }));
    return () => cancelAnimationFrame(frame);
  }, [hash, content]);
  return <div className="be-lesson-layout"><article className="be-article">
    <p className="be-breadcrumb">{topic.groupTitle} / {topic.title}</p><h1>{content.title}</h1><p className="be-deck">{content.deck}</p><div className="be-goal"><strong>Your goal</strong><p>{content.goal}</p></div>
    <BackendMobileOutline sections={content.sections.map(section => [section.id, section.title])} current={current} />
    {content.sections.map(section => <section id={section.id} key={section.id}>
      <h2>{section.title}</h2>{section.paragraphs.map((paragraph, index) => <p key={index}>{paragraph}</p>)}
      {section.bullets && <ul>{section.bullets.map(item => <li key={item}>{item}</li>)}</ul>}
      {section.diagram && <MechanismTrace key={section.id} diagram={section.diagram} />}
      {section.code && <figure className="be-code"><figcaption>{section.code.label}</figcaption><pre tabIndex={0}><code>{section.code.value}</code></pre></figure>}
      {section.table && <div className="be-table-scroll" tabIndex={0} role="region" aria-label={section.title}><table><thead><tr>{section.table.headers.map(label => <th key={label}>{label}</th>)}</tr></thead><tbody>{section.table.rows.map((row, index) => <tr key={index}>{row.map((cell, i) => i === 0 ? <th scope="row" key={i}>{cell}</th> : <td key={i}>{cell}</td>)}</tr>)}</tbody></table></div>}
      {section.note && <aside className="be-important"><strong>{section.note.title}</strong><p>{section.note.text}</p></aside>}
      {section.prediction && <Prediction question={section.prediction} />}
      <p className="be-section-sources">Sources: {section.sourceIds.map(id => <Link key={id} className="be-source-ref" to={`${path}/sources#${id}`}>{content.sources.find(source => source.id === id).title}</Link>)}</p>
    </section>)}
    <div className="be-quiet-panel"><h3>Check the small reference locally</h3><p>The optional bundle contains executable examples, synthetic workflow checks and database fixtures. Its README separates actual local checks from provider-specific guarantees.</p><a href={content.referenceDownload || "/backend/downloads/service-decisions-reference.zip"} className="be-button be-secondary" download>Download reference and checks <ArrowRight /></a><p className="be-caption">Existing Node 24 toolchain; PostgreSQL examples need your own disposable database. No cloud account or real payment.</p></div><div className="be-next"><p>Use the evidence. Explain the decision. Then change one condition.</p><Link className="be-button" to={`${path}/practice`}>Practice this idea <ArrowRight /></Link></div>
  </article><aside className="be-outline"><strong>In this lesson</strong><nav aria-label="Lesson sections">{content.sections.map(section => <Link key={section.id} to={`#${section.id}`} aria-current={current === section.id ? 'location' : undefined}>{section.title}</Link>)}</nav><Link to={`${path}/practice`}>Practice this idea <ArrowRight /></Link><Link to={`${path}/sources`}>Technical sources <ArrowRight /></Link></aside></div>;
}

function Prediction({ question }) {
  const [selected, setSelected] = useState(null);
  return <div className="be-prediction"><h3>Before moving on</h3><p>{question.question}</p><div className="be-actions">{question.choices.map((choice, index) => <button key={choice.text} className="be-button be-secondary" type="button" aria-pressed={selected === index} onClick={() => setSelected(index)}>{choice.text}</button>)}</div><p className="be-feedback" role="status">{selected === null ? 'Choose an answer, then compare the reasoning.' : question.choices[selected].feedback}</p></div>;
}
