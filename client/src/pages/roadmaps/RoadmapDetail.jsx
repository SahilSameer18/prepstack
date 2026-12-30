import { useEffect, useRef } from 'react';
import { ArrowLeft, ArrowRight } from '@phosphor-icons/react';
import { Link, Navigate, useLocation, useNavigate, useParams } from 'react-router-dom';
import { roadmapCatalog, roadmapGlossary } from '../../data/roadmapCatalog';
import Reveal from '../../components/ui/Reveal';
import TopicGroups from './TopicGroups';
import TopicActivity from './TopicActivity';
import RoadmapSteps from './RoadmapSteps';
import RoadmapStepResources from './RoadmapStepResources';
import RoadmapMap from './RoadmapMap.jsx';
import { coreStepNumber, isMapView, roadmapViewSearch } from './roadmapMapModel';
import { nextCoreItem, previewFragment, resolvePreviewSelection, topicDefinitions } from './roadmapPreview';

function focusReading(id, scroll = false) {
  const target = document.getElementById(id);
  // Normal selection keeps the viewport still. Only an explicit jump action
  // (Open first task) requests scrolling; keyboard focus must not cause a jump.
  if (scroll) target?.scrollIntoView({ block: 'start', behavior: 'instant' });
  target?.focus({ preventScroll: true });
}

export default function RoadmapDetail() {
  const { slug } = useParams();
  const { hash, search } = useLocation();
  const showMap = isMapView(search, hash);
  const navigate = useNavigate();
  const intent = useRef(null);
  const mapScroll = useRef(0);
  const previousMap = useRef(showMap);
  // Numeric aliases belong to the original source order, not the reading order.
  const legacyIndex = /^\d+$/.test(slug) ? Number(slug) : -1;
  const roadmap = roadmapCatalog.find(path => path.slug === slug) || (legacyIndex >= 0 && legacyIndex < 9 ? roadmapCatalog[legacyIndex] : null);
  const selection = roadmap && resolvePreviewSelection({ milestones: roadmap.steps }, hash);
  const step = selection?.milestone;
  const group = selection?.group || step?.groups.find(item => item.depth !== 'optional') || step?.groups[0];
  const stepId = step?.id;
  const groupId = group?.id;
  const taskId = `${stepId}/${groupId}-task`;

  useEffect(() => {
    const action = intent.current;
    intent.current = null;
    const returningToMap = showMap && !previousMap.current;
    previousMap.current = showMap;
    if (showMap) {
      if (returningToMap) window.scrollTo({ top: mapScroll.current, behavior: 'instant' });
      return;
    }
    if (!stepId) return;
    if (action === 'jump-task') focusReading(taskId, true);
    else if (action === 'jump-step') focusReading(stepId, true);
    else if (action === 'task') focusReading(taskId);
    else if (action === 'step') focusReading(stepId);
    else if (hash) document.getElementById(selection?.group ? `${stepId}/${groupId}` : stepId)?.scrollIntoView({ block: 'start', behavior: 'instant' });
  }, [hash, stepId, groupId, taskId, selection?.group, showMap]);

  if (!roadmap) return <Navigate to="/roadmaps" replace />;
  const index = roadmap.steps.findIndex(item => item.id === stepId);
  const number = coreStepNumber(roadmap.steps, stepId);
  const coreCount = roadmap.steps.filter(item => item.depth !== 'optional').length;
  const nextStep = nextCoreItem(roadmap.steps, stepId);
  const nextGroup = nextCoreItem(step.groups, groupId);
  const firstStep = roadmap.steps[0];
  const firstGroup = firstStep.groups.find(item => item.depth !== 'optional') || firstStep.groups[0];
  const definitions = topicDefinitions(group, roadmapGlossary);
  const followStep = () => { intent.current = 'step'; };
  const selectGroup = id => {
    if (id === groupId) return focusReading(taskId);
    intent.current = 'task';
    navigate({ hash: previewFragment(stepId, id) });
  };
  const startTask = () => {
    if (stepId === firstStep.id && groupId === firstGroup.id) focusReading(taskId, true);
    else intent.current = 'jump-task';
  };
  const selectMapStep = id => navigate({ search: roadmapViewSearch(search, 'map'), hash: previewFragment(id) });
  const viewLocation = view => ({ search: roadmapViewSearch(search, view), hash });
  const rememberMapPosition = () => { mapScroll.current = window.scrollY; };
  const openMapReading = topic => {
    rememberMapPosition();
    intent.current = topic ? 'jump-task' : 'jump-step';
  };

  return (
    <div className="relative">
      <div className="relative z-10 mx-auto max-w-7xl px-4 pb-16 text-left sm:px-6">
        <Reveal onLoad y={10}>
          <Link to="/roadmaps" className="mb-4 inline-flex min-h-11 items-center gap-2 text-sm text-muted hover:text-fg"><ArrowLeft aria-hidden="true" />Roadmaps <span aria-hidden="true">/</span><span className="text-fg-3">{roadmap.title}</span></Link>
          <h1 className="font-display text-3xl font-bold tracking-[-0.035em] text-fg sm:text-4xl lg:text-5xl">{roadmap.title}</h1>
          <p className="mt-3 max-w-3xl text-base leading-relaxed text-fg-3">{roadmap.guidance.outcome}</p>
          <p className="mt-2 text-sm leading-relaxed text-fg-3">{roadmap.guidance.audience}</p>
          {!showMap && index === 0 && <div className="mb-6 mt-5 flex flex-wrap items-center justify-between gap-x-6 gap-y-1 rounded-lg border border-brand/30 border-l-4 border-l-brand bg-brand/[0.06] px-4 py-2 text-sm leading-relaxed">
            <p className="text-fg"><strong>Start here:</strong> {roadmap.guidance.startLabel}</p>
            <Link to={{ hash: previewFragment(firstStep.id, firstGroup.id) }} onClick={startTask} className="inline-flex min-h-11 shrink-0 items-center gap-2 font-semibold text-brand">Open first task<ArrowRight aria-hidden="true" /></Link>
          </div>}
        </Reveal>
        <div className="mb-5 mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
          <nav aria-label="Roadmap view" className="inline-flex shrink-0 rounded-lg border border-ink/25 p-1 text-sm">
            {[['map', 'Map'], ['read', 'Read steps']].map(([view, label]) => <Link key={view} to={viewLocation(view)}
              onClick={() => { if (showMap && view === 'read') openMapReading(Boolean(selection.group)); }}
              aria-current={showMap === (view === 'map') ? 'page' : undefined}
              className={`inline-flex min-h-11 items-center justify-center rounded-md px-5 font-semibold transition-colors ${showMap === (view === 'map') ? 'amber-specular-button' : 'text-muted hover:text-fg'}`}>{label}</Link>)}
          </nav>
          {showMap && <p className="max-w-xl text-sm leading-relaxed text-fg-3">Start with step 01. Follow the solid line; dashed branches are optional.</p>}
        </div>
        {showMap ? <RoadmapMap roadmap={roadmap} selected={step} search={search} onSelect={selectMapStep} onRead={openMapReading} /> : <div className="lg:grid lg:grid-cols-[280px_minmax(0,1fr)] lg:items-start lg:gap-6 xl:gap-8">
          <RoadmapSteps steps={roadmap.steps} selected={step} onFollow={followStep} />
          <article className="min-w-0 rounded-xl border border-ink/20 bg-card p-4 [overflow-anchor:none] sm:p-6">
            <div className="flex flex-wrap items-start justify-between gap-x-5 gap-y-2">
              <h2 id={stepId} tabIndex={-1} className="scroll-mt-28 font-display text-2xl font-semibold tracking-tight text-fg outline-none sm:text-3xl"><span aria-hidden="true" className="mr-2 text-muted">{number ? `${String(number).padStart(2, '0')} /` : 'Optional /'}</span>{step.title}</h2>
              <span className="pt-1 text-xs leading-relaxed text-muted">{number ? `Viewing core step ${number} of ${coreCount}` : 'Viewing an optional step'}</span>
            </div>
            {step.depth === 'optional' && <p className="mt-2 text-sm font-semibold text-brand">Optional branch — continue here when it helps your goal.</p>}
            <p className="mt-3 text-base leading-relaxed text-fg-3">{step.goal}</p>
            {step.clarification && <aside aria-label="Important distinction" className="mt-4 rounded-lg border-l-2 border-brand bg-brand/5 px-4 py-3 text-sm leading-relaxed text-fg-3">{step.clarification}</aside>}
            <h3 className="mb-3 mt-6 text-lg font-semibold text-fg">Learn in this order</h3>
            <TopicGroups milestone={step} selectedGroup={group} onSelect={selectGroup} />
            {step.groups.map(item => <section key={item.id} id={`${stepId}/${item.id}-content`} hidden={item.id !== groupId}
              aria-label={`${item.title} task`} className="mt-6 border-t border-ink/15 pt-5">
              {item.id === groupId && <>
                {group.prerequisites.length > 0 && <p className="mb-4 text-sm leading-relaxed text-fg-3">Before this topic: {group.prerequisites.join(', ')}. Use the foundation links below if you need a refresher.</p>}
                <TopicActivity activity={group.activity} first={stepId === firstStep.id && groupId === firstGroup.id} headingId={taskId} />
                {nextGroup && <Link to={{ hash: previewFragment(stepId, nextGroup.id) }} onClick={() => { intent.current = 'task'; }} className="mt-4 inline-flex min-h-11 items-center gap-2 rounded-lg border border-brand/40 px-4 py-2 text-sm font-semibold text-brand">Next topic: {nextGroup.title}<ArrowRight aria-hidden="true" /></Link>}
                {definitions.length > 0 && <details className="mt-4 text-sm leading-relaxed"><summary className="min-h-11 cursor-pointer py-3 font-semibold text-fg">Terms in this topic</summary><dl className="space-y-3 text-fg-3">{definitions.map(([term, meaning]) => <div key={term}><dt className="font-semibold text-fg">{term}</dt><dd>{meaning}</dd></div>)}</dl></details>}
              </>}
            </section>)}
            <details className="mt-5 border-t border-ink/15 pt-2 text-sm leading-relaxed text-muted">
              <summary className="min-h-11 cursor-pointer py-3 font-semibold text-fg">Step overview</summary>
              <p className="mb-3">Earlier overview and reference material are retained here. Follow the current task above for the local core; hosted services and provider-specific extensions are optional.</p>
              <p className="mb-3">{step.desc}</p>
              {step.time && <p className="mb-3">Earlier study-time guide: {step.time}. This is not a calibrated completion promise.</p>}
              <ul className="list-disc space-y-2 pb-3 pl-5">{step.topics.map(topic => <li key={topic}>{topic}</li>)}</ul>
            </details>
            <RoadmapStepResources key={stepId} step={step} isDsa={roadmap.slug === 'dsa'} roadmapSlug={roadmap.slug} />
            {nextStep && <Link to={{ hash: previewFragment(nextStep.id) }} onClick={followStep} className="mt-6 flex min-h-12 items-center justify-between gap-4 rounded-lg border border-ink/20 px-4 py-3 text-sm font-semibold text-fg transition-colors hover:border-brand/50"><span><span className="mb-1 block text-xs font-normal text-muted">Next core step</span>{nextStep.title}</span><ArrowRight aria-hidden="true" className="shrink-0 text-brand" /></Link>}
          </article>
        </div>}
        <details className="mt-6 max-w-3xl text-sm leading-relaxed text-fg-3">
          <summary className="min-h-11 cursor-pointer py-3 font-semibold text-fg">Foundation help and optional depth</summary>
          <p className="mb-3">Review only the knowledge you need. You do not have to finish every related roadmap.</p>
          <ul className="list-disc space-y-2 pl-5">{roadmap.guidance.bridges.map(bridge => <li key={bridge.href}><Link to={bridge.href} className="inline-flex min-h-11 items-center gap-2 text-brand underline underline-offset-4">{bridge.label}<ArrowRight aria-hidden="true" /></Link></li>)}</ul>
          <dl className="mt-3 space-y-3">{roadmap.entryRequirements.map(entry => <div key={entry.title}><dt className="font-semibold text-fg">{entry.title}</dt><dd>{entry.bridge}</dd></div>)}</dl>
          <p className="mb-2 mt-4 font-semibold text-fg">Optional depth</p>
          <ul className="list-disc space-y-2 pl-5">{roadmap.optionalDepth.map(item => <li key={item}>{item}</li>)}</ul>
          {!roadmap.planningSupported && <p className="mt-4 text-muted">This is a reading path. Scheduling this path in My Plan is not available yet.</p>}
        </details>
      </div>
    </div>
  );
}
