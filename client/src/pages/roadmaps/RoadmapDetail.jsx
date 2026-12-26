import { useEffect, useRef } from 'react';
import { ArrowLeft, ArrowRight } from '@phosphor-icons/react';
import { Link, Navigate, useLocation, useNavigate, useParams } from 'react-router-dom';
import { roadmaps } from '../../data/roadmaps';
import preview from '../../data/roadmapPreview.json';
import Reveal from '../../components/ui/Reveal';
import TopicGroups from './TopicGroups';
import RoadmapSteps from './RoadmapSteps';
import RoadmapStepResources from './RoadmapStepResources';
import { previewFragment, resolvePreviewSelection } from './roadmapPreview';

// Draft topic metadata remains development-only. Production retains the original
// topics in the new layout until the content/release checks are approved.
const draftPaths = import.meta.env.DEV ? preview.paths.filter(path => !path.candidate) : [];
const glossary = import.meta.env.DEV ? preview.glossary : {};

export default function RoadmapDetail() {
  const { slug } = useParams();
  const { hash } = useLocation();
  const navigate = useNavigate();
  const intent = useRef(null);
  const roadmap = roadmaps.find(path => path.slug === slug) || (/^\d+$/.test(slug) ? roadmaps[Number(slug)] : null);
  const draft = draftPaths.find(path => path.slug === roadmap?.slug);
  // Original steps remain authoritative for order, links and learning content.
  const selection = roadmap && resolvePreviewSelection({ milestones: roadmap.steps.map(step => {
    const authored = draft?.milestones.find(item => item.id === step.id);
    return {
      ...step,
      topics: step.topics?.map((topic, index) => authored?.topicCorrections?.[index] || topic),
      groups: authored?.groups || [],
      clarification: authored?.clarification,
    };
  }) }, hash);
  const step = selection?.milestone;
  const group = selection?.group;
  const stepId = step?.id;
  const groupId = group?.id;
  const index = roadmap?.steps.findIndex(item => item.id === stepId) ?? -1;

  useEffect(() => {
    const action = intent.current;
    intent.current = null;
    if (!stepId || action === 'group') return;
    if (hash || action === 'step') {
      const target = document.getElementById(groupId ? `${stepId}/${groupId}` : stepId);
      target?.scrollIntoView({ block: 'start', behavior: 'instant' });
      if (action === 'step') target?.focus({ preventScroll: true });
    }
  }, [hash, stepId, groupId]);

  if (!roadmap) return <Navigate to="/roadmaps" replace />;
  const next = roadmap.steps[index + 1];
  const follow = () => {
    intent.current = 'step';
    // Selecting the current step also returns keyboard/mobile focus to its content.
    document.getElementById(step.id)?.focus({ preventScroll: true });
  };

  return (
    <div className="relative">
      <div className="relative z-10 mx-auto max-w-6xl px-4 pb-16 text-left sm:px-6">
        <Reveal onLoad y={10}>
          <Link to="/roadmaps" className="mb-4 inline-flex min-h-11 items-center gap-2 text-sm text-muted hover:text-fg"><ArrowLeft aria-hidden="true" />Roadmaps <span aria-hidden="true">/</span><span className="text-fg-3">{roadmap.title}</span></Link>
          <h1 className="sr-only font-display text-3xl font-bold tracking-[-0.035em] text-fg lg:not-sr-only lg:text-5xl">{roadmap.title}</h1>
          <p className="mt-3 hidden max-w-3xl text-base leading-relaxed text-fg-3 lg:block">{roadmap.desc}</p>
          <p className="mt-3 hidden text-sm leading-relaxed text-muted lg:block">{roadmap.steps.length} steps · {roadmap.level} · {roadmap.duration}</p>
          {draft && (
            <details className="mt-4 max-w-3xl text-sm leading-relaxed text-fg-3">
              <summary className="min-h-11 cursor-pointer py-3 font-semibold text-fg">Before you begin</summary>
              <p className="mb-3 text-muted">Review the foundations you need. You do not have to complete every related roadmap.</p>
              <dl className="space-y-3">
                {draft.entryRequirements.map(entry => <div key={entry.title}><dt className="font-semibold">{entry.title}</dt><dd className="mt-1">{entry.bridge}</dd></div>)}
              </dl>
              <p className="mb-2 mt-4 font-semibold text-fg">Optional depth</p>
              <ul className="list-disc space-y-2 pl-5">{draft.optionalDepth.map(item => <li key={item}>{item}</li>)}</ul>
            </details>
          )}
        </Reveal>
        <div className="mt-7 border-t border-ink/15 pt-7 lg:grid lg:grid-cols-[250px_minmax(0,1fr)] lg:gap-9 xl:gap-12">
          <RoadmapSteps steps={roadmap.steps} selected={step} onFollow={follow} />
          <article className="min-w-0">
            <h2 id={step.id} tabIndex={-1} className="scroll-mt-28 font-display text-2xl font-semibold tracking-tight text-fg outline-none sm:text-3xl"><span aria-hidden="true" className="mr-2 text-muted">{String(index + 1).padStart(2, '0')} /</span>{step.title}</h2>
            <p className="mt-3 text-base leading-relaxed text-fg-3">{step.goal || step.desc}</p>
            {step.time && <p className="mt-3 text-sm text-muted">Estimated study time: {step.time}</p>}
            {step.clarification && <aside aria-label="Important distinction" className="mt-5 rounded-lg border-l-2 border-brand bg-brand/5 px-4 py-3 text-sm leading-relaxed text-fg-3">{step.clarification}</aside>}
            <h3 className="mb-3 mt-7 text-lg font-semibold text-fg">Topics in this step</h3>
            {step.groups.length > 0 ? (
              <TopicGroups compact milestone={step} selectedGroup={group} glossary={glossary} onToggle={id => {
                intent.current = 'group';
                navigate({ hash: previewFragment(step.id, id) }, { replace: true });
              }} />
            ) : <ul className="divide-y divide-ink/10 border-y border-ink/15">{step.topics?.map(topic => <li key={topic} className="py-3 text-base leading-relaxed text-fg-3">{topic}</li>)}</ul>}
            <details className="mt-4 text-sm text-muted"><summary className="cursor-pointer py-3">Step overview</summary><p className="mb-3 leading-relaxed">{step.desc}</p>{step.groups.length > 0 && <ul className="list-disc space-y-2 pb-3 pl-5 leading-relaxed">{step.topics?.map(topic => <li key={topic}>{topic}</li>)}</ul>}</details>
            <RoadmapStepResources key={step.id} step={step} isDsa={roadmap.slug === 'dsa'} />
            {next && <Link to={{ hash: previewFragment(next.id) }} onClick={follow} className="mt-7 flex min-h-12 items-center justify-between gap-4 rounded-xl border border-ink/20 px-4 py-3 text-sm font-semibold text-fg transition-colors hover:border-brand/50"><span><span className="mb-1 block text-xs font-normal text-muted">Next step</span>{next.title}</span><ArrowRight aria-hidden="true" className="shrink-0 text-brand" /></Link>}
          </article>
        </div>
      </div>
    </div>
  );
}
