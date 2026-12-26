import { useEffect, useRef } from 'react';
import { ArrowLeft } from '@phosphor-icons/react';
import { Link, Navigate, useLocation, useNavigate, useParams } from 'react-router-dom';
import preview from '../../data/roadmapPreview.json';
import { roadmaps } from '../../data/roadmaps';
import NotFound from '../NotFound';
import TopicGroups from './TopicGroups';
import { previewFragment, resolvePreviewSelection } from './roadmapPreview';
import MilestoneResources from './MilestoneResources';
import MilestoneNavigation from './MilestoneNavigation';

export default function RoadmapPreviewDetail() {
  const { slug } = useParams();
  const { hash } = useLocation();
  const navigate = useNavigate();
  const skipScroll = useRef(false);
  const focusHeading = useRef(false);
  const roadmap = preview.paths.find(path => path.slug === slug);
  const selection = roadmap ? resolvePreviewSelection(roadmap, hash) : null;
  const milestone = selection?.milestone;
  const selectedGroup = selection?.group;

  // A pasted link opens its target. Toggling in place keeps the reader's scroll position.
  useEffect(() => {
    if (skipScroll.current) {
      skipScroll.current = false;
      return;
    }
    if (!hash || !milestone) return;
    const target = document.getElementById(selectedGroup ? `${milestone.id}/${selectedGroup.id}` : milestone.id);
    target?.scrollIntoView({ block: 'start' });
    if (focusHeading.current) {
      target?.focus({ preventScroll: true });
      focusHeading.current = false;
    }
  }, [hash, milestone, selectedGroup]);

  if (!roadmap) return <NotFound />;
  // Existing paths have one learner-facing presentation; retain old draft links as aliases.
  if (!roadmap.candidate) return <Navigate to={`/roadmaps/${slug}${hash}`} replace />;
  const original = roadmaps.find(path => path.slug === slug)?.steps.find(step => step.id === milestone.id);
  const chooseMilestone = (id, moveFocus = false) => {
    focusHeading.current = moveFocus;
    if (!moveFocus) skipScroll.current = true;
    navigate({ hash: previewFragment(id) });
  };
  const toggleGroup = id => {
    skipScroll.current = true;
    navigate({ hash: previewFragment(milestone.id, id) }, { replace: true });
  };

  return (
    <div className="mx-auto max-w-6xl px-4 pb-16 sm:px-6">
      <Link to="/roadmaps/preview" className="mb-6 inline-flex min-h-11 items-center gap-2 text-sm text-muted">
        <ArrowLeft aria-hidden="true" /> All roadmap previews
      </Link>
      <p className="mb-3 font-medium text-brand">{roadmap.candidate ? 'Candidate path · Curriculum preview' : 'Curriculum preview'}</p>
      <h1 className="max-w-4xl font-display text-4xl font-bold tracking-tight text-fg sm:text-5xl">{roadmap.title}</h1>
      <p className="mt-4 max-w-3xl text-base leading-relaxed text-fg-3 sm:text-lg">{roadmap.goal}</p>
      <p className="mt-4 max-w-3xl rounded-xl border border-ink/10 bg-ink/[0.02] p-4 text-sm leading-relaxed text-muted">This draft is being reviewed. Reading does not change your plan or progress.{roadmap.candidate ? ' This candidate is not available as a new study-plan goal.' : ''}</p>
      <details className="mt-6 max-w-3xl rounded-xl border border-ink/15 px-4">
        <summary className="cursor-pointer py-4 font-semibold text-fg">Before you begin</summary>
        <p className="mb-4 text-sm leading-relaxed text-muted">Review only the foundations you need. You do not have to complete every related roadmap.</p>
        <dl className="space-y-4 pb-5">
          {roadmap.entryRequirements.map(entry => (
            <div key={entry.title}>
              <dt className="font-medium text-fg">{entry.title}</dt>
              <dd className="mt-1 text-sm leading-relaxed text-fg-3">{entry.bridge}</dd>
            </div>
          ))}
        </dl>
      </details>

      <div className="mt-10 lg:grid lg:grid-cols-[15rem_minmax(0,1fr)] lg:gap-12">
        <MilestoneNavigation
          milestones={roadmap.milestones}
          selected={milestone}
          onChoose={chooseMilestone}
          onFollow={() => { focusHeading.current = true; }}
        />
        <div className="min-w-0">
          <p className="mb-2 text-sm text-muted">Milestone {roadmap.milestones.indexOf(milestone) + 1} of {roadmap.milestones.length}{milestone.depth === 'optional' ? ' · Optional' : ' · Required'}</p>
          <h2 id={milestone.id} tabIndex={-1} className="scroll-mt-24 font-display text-3xl font-semibold tracking-tight text-fg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand">{milestone.title}</h2>
          <p className="mt-3 text-base leading-relaxed text-fg-3">{milestone.goal}</p>
          {milestone.clarification && <aside aria-label="Important distinction" className="mt-5 rounded-lg border-l-2 border-brand bg-brand/5 px-4 py-3 text-sm leading-relaxed text-fg-3">{milestone.clarification}</aside>}
          {milestone.prerequisites.length > 0 && (
            <div className="mt-5">
              <h3 className="text-sm font-semibold text-fg">Know this first</h3>
              <ul className="mt-1 flex flex-wrap gap-x-4 gap-y-1">
                {milestone.prerequisites.map(id => (
                  <li key={id}>
                    <Link
                      to={{ hash: previewFragment(id) }}
                      onClick={() => { focusHeading.current = true; }}
                      className="inline-flex min-h-11 items-center text-sm text-brand underline-offset-4 hover:underline"
                    >
                      {roadmap.milestones.find(step => step.id === id)?.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}
          <h3 className="mb-3 mt-7 text-base font-semibold text-fg">Topic groups <span className="font-normal text-muted">· {milestone.groups.length}</span></h3>
          <TopicGroups milestone={milestone} selectedGroup={selectedGroup} glossary={preview.glossary} onToggle={toggleGroup} />
          <MilestoneResources original={original} milestone={milestone} backgroundReading={roadmap.backgroundReading} />
        </div>
      </div>
    </div>
  );
}
