import { ArrowSquareOut } from '@phosphor-icons/react';
import { Link } from 'react-router-dom';
import { practiceLink } from './roadmapLinks';

// Keep milestone-wide resources separate from topic groups: exact group mappings ship later.
export default function MilestoneResources({ original, milestone, backgroundReading }) {
  const resources = original?.resources || backgroundReading;
  const checks = original?.checkpoint || (milestone.proposedCheck ? [milestone.proposedCheck] : []);

  return (
    <section className="mt-9 space-y-7 border-t border-ink/10 pt-7" aria-label="Milestone resources and checks">
      <div>
        <h3 className="text-base font-semibold text-fg">{original ? 'Milestone resources' : 'Background reading'}</h3>
        <p className="mt-1 text-sm leading-relaxed text-muted">
          {original ? 'These existing links cover the broader milestone.' : 'These sources introduce the field. Topic-specific learning links are being prepared.'}
        </p>
        <ul className="mt-3 space-y-1">
          {resources.map(resource => (
            <li key={resource.url}>
              <a href={resource.url} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-2 py-2 text-sm font-medium text-brand underline-offset-4 hover:underline [overflow-wrap:anywhere]">
                {resource.label || resource.title}
                <ArrowSquareOut aria-hidden="true" className="shrink-0" />
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
      {original?.practice?.length > 0 && (
        <div>
          <h3 className="text-base font-semibold text-fg">Existing milestone practice</h3>
          <ul className="mt-2 space-y-1">
            {original.practice.map(entry => {
              const link = practiceLink(entry);
              return (
                <li key={entry.target}>
                  <Link to={link.path} className="inline-flex min-h-11 items-center py-2 text-sm font-medium text-brand underline-offset-4 hover:underline">{link.label}</Link>
                </li>
              );
            })}
          </ul>
        </div>
      )}
      {checks.length > 0 && (
        <div>
          <h3 className="text-base font-semibold text-fg">Check your understanding</h3>
          <p className="mt-1 text-sm leading-relaxed text-muted">
            {original ? 'Try these existing milestone checks yourself.' : 'Suggested checks are being reviewed; exercises and grading are not available yet.'}
          </p>
          <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-relaxed text-fg-3">
            {checks.map(check => <li key={check}>{check}</li>)}
          </ul>
        </div>
      )}
      {original?.project && (
        <div>
          <h3 className="text-base font-semibold text-fg">Existing project brief</h3>
          <p className="mt-2 text-sm leading-relaxed text-fg-3">{original.project.brief}</p>
        </div>
      )}
    </section>
  );
}
