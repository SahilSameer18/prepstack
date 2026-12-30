import { ArrowRight, ArrowSquareOut } from '@phosphor-icons/react';
import { Link } from 'react-router-dom';
import ThinkingLinks from '../../components/dsa/ThinkingLinks';
import { practiceLink, projectLink } from './roadmapLinks';
import { backendLessonForStep } from './backendLinks';

// These are existing step-wide destinations, not newly authored topic exercises.
export default function RoadmapStepResources({ step, isDsa, roadmapSlug }) {
  const backend = backendLessonForStep(roadmapSlug, step.id);
  return (
    <section aria-label="Resources and practice" className="mt-8 space-y-7 border-t border-ink/15 pt-6">
      {backend && <div><h3 className="text-base font-semibold text-fg">Think through the backend decision</h3><p className="mt-2 text-sm text-fg-3">An optional language-independent explanation for this step.</p><Link className="inline-flex min-h-11 items-center gap-2 text-sm text-brand" to={backend.path}>{backend.label}<ArrowRight aria-hidden="true" /></Link></div>}
      {step.resources?.length > 0 && (
        <div>
          <h3 className="text-lg font-semibold text-fg">Resources for this step</h3>
          <ul className="mt-3 divide-y divide-ink/10">
            {step.resources.map(resource => (
              <li key={resource.url}><a href={resource.url} target="_blank" rel="noopener noreferrer" className="flex min-h-12 items-center justify-between gap-4 py-3 text-sm leading-relaxed text-fg-3 transition-colors hover:text-brand">
                <span>{resource.label}<span className="sr-only"> (opens in a new tab)</span></span><ArrowSquareOut aria-hidden="true" className="shrink-0" />
              </a></li>
            ))}
          </ul>
        </div>
      )}
      {step.practice?.length > 0 && (
        <div>
          <h3 className="mb-2 text-base font-semibold text-fg">Practice for this step</h3>
          <ul>{step.practice.map(entry => {
            const link = practiceLink(entry);
            return <li key={entry.target}><Link to={link.path} className="inline-flex min-h-11 items-center gap-2 py-2 text-sm text-brand">{link.label}<ArrowRight aria-hidden="true" className="shrink-0" /></Link></li>;
          })}</ul>
        </div>
      )}
      {isDsa && <ThinkingLinks step={step.id} />}
      {step.practice?.some(entry => entry.kind === 'notes' && entry.target === 'dbms:dbms-sql') && (
        <div>
          <h3 className="text-base font-semibold text-fg">Try SQL with real tables</h3>
          <p className="mt-2 text-sm text-fg-3">Work through queries and practise on PostgreSQL. Your roadmap progress and study schedule stay the same.</p>
          <Link to="/sql" className="inline-flex min-h-11 items-center gap-2 text-sm text-brand">Open SQL learning and practice <ArrowRight aria-hidden="true" /></Link>
        </div>
      )}
      {step.practice?.some(entry => entry.kind === 'notes' && entry.target.startsWith('oops:')) && (
        <div>
          <h3 className="text-base font-semibold text-fg">Try object design (optional)</h3>
          <p className="mt-2 text-sm text-fg-3">Apply OOP to a small design with Java examples. This does not change your roadmap progress or study schedule.</p>
          <Link to="/lld/guides/requirements" className="inline-flex min-h-11 items-center gap-2 text-sm text-brand">Start LLD foundations <ArrowRight aria-hidden="true" /></Link>
        </div>
      )}
      <div className="divide-y divide-ink/15 border-y border-ink/15">
        {step.checkpoint?.length > 0 && (
          <details className="py-1">
            <summary className="cursor-pointer py-4 font-semibold text-fg">Check your understanding</summary>
            <ul className="list-disc space-y-3 pb-5 pl-5 text-base leading-relaxed text-fg-3">{step.checkpoint.map(check => <li key={check}>{check}</li>)}</ul>
          </details>
        )}
        {step.project && (
          <details className="py-1">
            <summary className="cursor-pointer py-4 font-semibold text-fg">Mini-project</summary>
            <p className="pb-3 text-sm leading-relaxed text-muted">Step-wide project reference. Follow the current tasks first; hosted services and provider-specific extensions are optional.</p>
            <p className="pb-3 text-base leading-relaxed text-fg-3">{step.project.brief}</p>
            {step.project.deliverables && <ul className="list-disc space-y-2 pb-4 pl-5 text-sm leading-relaxed text-fg-3">{step.project.deliverables.map(item => <li key={item}>{item}</li>)}</ul>}
            {step.project.optionalDeliverables?.length > 0 && <details className="mb-4"><summary className="cursor-pointer py-3 font-semibold text-fg">Optional extension</summary><ul className="list-disc space-y-2 pl-5 text-sm leading-relaxed text-fg-3">{[...step.project.optionalDeliverables, ...step.project.optionalChecks].map(item => <li key={item}>{item}</li>)}</ul></details>}
            {step.project.rubric && <ul aria-label="Project review criteria" className="list-disc space-y-2 pb-4 pl-5 text-sm leading-relaxed text-fg-3">{step.project.rubric.map(item => <li key={item}>{item}</li>)}</ul>}
            {step.project.toolPolicy && <p className="pb-4 text-sm leading-relaxed text-muted">{step.project.toolPolicy}</p>}
            {step.project.stack && <Link to={projectLink(step.project)} className="mb-4 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-brand">Generate an idea with {step.project.stack}<ArrowRight aria-hidden="true" /></Link>}
          </details>
        )}
      </div>
    </section>
  );
}
