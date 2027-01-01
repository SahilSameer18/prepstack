import { useState, useEffect, useId } from 'react';
import { CaretLeft, CaretRight, ChatCircle, Check, CheckCircle, Clock, Flag, Info, List, Warning } from "@phosphor-icons/react";
import { useParams, useNavigate, useLocation, Link } from 'react-router-dom';
import { useNotes, useNotesSummary } from '../../hooks/useNotes';
import { useActiveHeading } from '../../hooks/useActiveHeading';
import { useAuth } from '../../hooks/useAuth';
import SignInNotice from '../../components/auth/SignInNotice';
import { motion, useReducedMotion } from 'framer-motion';
import PlanDialog from '../../components/ui/PlanDialog';
import { SkeletonNotesDetail } from '../../components/ui/Skeletons';
import { useLoadingGate } from '../../hooks/useLoadingGate';
import { PageErrorState } from '../../components/ui/ErrorComponents';
import SelectField from '../../components/ui/SelectField';
import Accordion from '../../components/ui/Accordion';
import Quiz from '../../components/notes/Quiz';
import ReadingText from './NotesText';
import '../../components/learning/learning.css';
import { topicId, presentationFor, outlineOf, subjectReferences } from './notesPresentation';
import Diagram from '../../components/notes/Diagram';
import AskPrepStack from '../../components/notes/AskPrepStack';
import { formatDate } from '../../utils/formatDate';
import { CONTACT_EMAIL } from '../../data/contact';
import { SPRING } from "../../utils/motion";
import NotesLesson from './NotesLesson';
import { lessonFor, notesLessons } from './notesLessons';
import './notes.css';

// ── Sections written before the new template (no lastChecked): their topics keep the old blocks ────────────────
// One neutral look for every block; amber marks the interview answer and red the traps, as everywhere else in the app.
const SectionBlock = ({ title, items, icon: Icon, colorClass, bgClass, borderClass }) => {
  if (!items || items.length === 0) return null;

  return (
    <div className={`mb-6 p-5 sm:p-6 rounded-2xl border ${bgClass} ${borderClass} text-left`}>
      <h4 className={`flex items-center gap-2 text-sm font-ui font-bold mb-3 ${colorClass}`}>
        {Icon && <Icon className="text-sm" />}
        {title}
      </h4>
      <ul className="space-y-2.5">
        {items.map((item, idx) => (
          <li key={idx} className="flex items-start gap-3 text-fg-2">
            <span className={`mt-2.5 w-1.5 h-1.5 rounded-full flex-shrink-0 ${colorClass.replace('text-', 'bg-')}`} />
            <span className="leading-[1.75] text-[15px] sm:text-base">{item}</span>
          </li>
        ))}
      </ul>
    </div>
  );
};

// [topic field, heading, icon, token classes]. Spelled out in full so Tailwind can see every class.
const NEUTRAL = ['text-fg-3', 'bg-ink/[0.025]', 'border-ink/[0.08]'];
const LEGACY_BLOCKS = [
  ['concept', 'Concept', Info, ...NEUTRAL],
  ['deepInsight', 'Deep Insight', Info, ...NEUTRAL],
  ['why', 'Why it matters', null, ...NEUTRAL],
  ['realWorld', 'Real World Examples', CheckCircle, ...NEUTRAL],
  ['traps', 'Common Traps / Gotchas', Warning, 'text-bad', 'bg-bad-solid/[0.05]', 'border-bad-solid/[0.18]'],
  ['interviewAnswer', 'How to Answer in Interview', ChatCircle, 'text-brand', 'bg-brand/[0.06]', 'border-brand/[0.2]'],
  ['flow', 'Flow Step-by-Step', null, ...NEUTRAL],
  ['conditions', 'Conditions', null, ...NEUTRAL],
  ['pcbContains', 'PCB Contains', null, ...NEUTRAL],
  ['solution', 'Solution Concept', null, ...NEUTRAL],
  ['list', 'Key Takeaways', null, ...NEUTRAL],
];

const LegacyTopic = ({ topic }) => (
  <section className="mb-12">
    <h2 className="text-2xl font-display font-bold tracking-tight text-fg mb-5 text-left">{topic.name}</h2>
    {LEGACY_BLOCKS.map(([field, title, icon, colorClass, bgClass, borderClass]) => (
      <SectionBlock key={field} title={title} items={topic[field]} icon={icon} colorClass={colorClass} bgClass={bgClass} borderClass={borderClass} />
    ))}
    {topic.followUps && (
      <div className="mt-8 pt-6 border-t border-ink/[0.08] text-left">
        <h4 className="text-sm font-ui font-bold text-muted mb-3.5">Interview Follow-up Questions</h4>
        <ul className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {topic.followUps.map((q, idx) => (
            <li key={idx} className="bg-card border border-ink/[0.08] p-4 rounded-xl text-fg-3 text-sm leading-relaxed hover:border-ink/[0.15] transition-colors">{q}</li>
          ))}
        </ul>
      </div>
    )}
  </section>
);

const LegacySection = ({ section }) => (
  <>
    {section.overview?.length > 0 && (
      <div className="mb-8 space-y-3 text-fg-2 text-[17px] leading-[1.75] text-left">
        {section.overview.map((line, i) => <ReadingText key={i} text={line} />)}
      </div>
    )}
    {section.topics.map((topic) => <LegacyTopic key={topic.name} topic={topic} />)}
  </>
);

// ── Sections written to the template (they have lastChecked) ──────────────────────────────────────────────────────────
const Heading = ({ id, children }) => <h2 id={id} className="scroll-mt-28 border-b border-ink pb-3 text-left font-code text-xs uppercase tracking-[0.14em] text-fg-3">{children}</h2>;

// Why it matters, Example and How it fails: a small label and a thin coloured rule, not a filled box
const Aside = ({ label, tone, rule, children, layout }) => (
  <div className={`border-l-2 pl-5 ${rule}`}>
    <p className={`mb-1.5 font-code text-xs uppercase tracking-[0.14em] ${tone}`}>{label}</p>
    <ReadingText text={children} layout={layout} className="text-[15px] text-fg-3" />
  </div>
);

const TopicCard = ({ sectionId, topic, fields, diagrams, firstDiagram }) => (
  <article id={topicId(topic.name)} className="notes-topic text-left">
    <h3>{topic.name}</h3>
    <ReadingText text={topic.definition} layout={fields?.definition} className="notes-definition" />
    <div className="mt-7 space-y-7">
      <Aside label="Why it matters" tone="text-brand" rule="border-brand/50" layout={fields?.why}>{topic.why}</Aside>
      <Aside label="Example" tone="text-muted" rule="border-ink/[0.25]" layout={fields?.example}>{topic.example}</Aside>
      {lessonFor(sectionId, topic.name) && <NotesLesson lesson={lessonFor(sectionId, topic.name)} />}
      {diagrams?.map((diagram, index) => <div key={diagram.caption} id={firstDiagram && index === 0 ? 'diagrams' : undefined}><Diagram diagram={diagram} textView caption={<ReadingText text={diagram.caption} />} /></div>)}
      <Aside label="How it fails" tone="text-bad" rule="border-bad-solid/50" layout={fields?.failure}>{topic.failure}</Aside>
    </div>
  </article>
);

// "blind-75:graph" -> the sheet page; "backend:learn-sql" -> that step on the roadmap page
const relatedLinks = (links) => [
  ...links.sheetTopics.map((target) => ({ key: target, path: `/dsa/${target.split(':')[0]}`, label: `Practise on the ${target.split(':')[0].replace(/-/g, ' ')} sheet` })),
  ...links.roadmapSteps.map((target) => { const [slug, step] = target.split(':'); return { key: target, path: `/roadmaps/${slug}#${step}`, label: `Roadmap: ${slug.replace(/-/g, ' ')}` }; }),
];

const OnThisPage = ({ outline, onPick }) => {
  const ids = outline.flatMap((o) => [o.id, ...(o.sub || []).map((s) => s.id)]);
  const active = useActiveHeading(ids, 184);
  const link = (item, small) => (
    <a
      key={item.id}
      href={`#${item.id}`}
      aria-current={active === item.id ? 'location' : undefined}
      className={`block py-1 leading-snug transition-colors ${small ? 'pl-3 text-[13px]' : 'text-sm font-semibold'} ${active === item.id ? 'text-brand' : 'text-muted hover:text-fg'}`}
    >
      {item.label}
    </a>
  );
  return (
    <nav aria-label="On this page" className="notes-outline text-left" onClick={onPick}>
      <p className="mb-2 font-code text-xs uppercase tracking-[0.14em] text-muted">On this page</p>
      <ul className="space-y-0.5 border-l border-ink/[0.1] pl-3">
        {outline.map((o) => (
          <li key={o.id}>
            {link(o)}
            {o.sub && <div>{o.sub.map((s) => link(s, true))}</div>}
          </li>
        ))}
      </ul>
    </nav>
  );
};

const ReviewedSection = ({ section }) => {
  const presentation = presentationFor(section);
  const firstDiagramTopic = section.topics.find(topic => presentation.grouped[topic.name]?.length)?.name;
  const { user, loading: authLoading } = useAuth();
  const [quizDone, setQuizDone] = useState(false);
  return (
  <div className="min-w-0 space-y-14 [overflow-wrap:anywhere]">
    <div className="space-y-3 text-fg-2 text-[17px] leading-[1.75] text-left">
      {section.overview.map((line, i) => <ReadingText key={i} text={line} />)}
    </div>

    {presentation.overview.length > 0 && <section id="diagrams" aria-label="Section diagrams" className="space-y-5">
      {presentation.overview.map(diagram => <Diagram key={diagram.caption} diagram={diagram} textView />)}
    </section>}
    <div>
      <Heading id="topics">Topics</Heading>
      <div>{section.topics.map(topic => <TopicCard key={topic.name} sectionId={section.id} topic={topic} fields={presentation.fields[topic.name]} diagrams={presentation.grouped[topic.name]} firstDiagram={!presentation.overview.length && firstDiagramTopic === topic.name} />)}</div>
    </div>

    <div>
      <Heading id="mistakes">Common mistakes</Heading>
      <ul className="mt-6 space-y-3 text-left">
        {section.mistakes.map((m) => (
          <li key={m} className="flex items-start gap-3 text-fg-2 text-base leading-relaxed">
            <Warning className="text-bad mt-1.5 shrink-0" aria-hidden="true" />
            <ReadingText text={m} />
          </li>
        ))}
      </ul>
    </div>

    <div>
      <Heading id="questions">Interview questions</Heading>
      <div className="text-left">
        {section.questions.map((q) => (
          <Accordion flat key={q.question} title={q.question}>
            <p className="notes-interview-prompt">Try explaining it in your own words, then compare with this answer.</p>
            <ReadingText text={q.answer} className="text-fg-2 text-base" />
          </Accordion>
        ))}
      </div>
    </div>

    <div>
      <Heading id="quiz">Check yourself</Heading>
      <p className="notes-interview-prompt">Choose an answer, then check it. Your reading position does not depend on your score.</p>
      <div className="mt-6"><Quiz quiz={section.quiz} confirmAnswers onComplete={(correct) => setQuizDone(correct !== null)} /></div>
      {quizDone && !user && !authLoading && (
        <div className="mt-4">
          <SignInNotice text="This score is not saved. Sign in to keep track of your progress in My plan." />
        </div>
      )}
    </div>

    <div>
      <Heading id="keep-going">Keep going</Heading>
      <ul className="divide-y divide-ink/[0.1] border-b border-ink/[0.1]">
        {relatedLinks(section.links).map((l) => (
          <li key={l.key}>
            <Link to={l.path} className="flex items-center justify-between gap-3 py-3.5 min-h-[44px] text-fg-2 hover:text-fg transition-colors">
              <span className="capitalize">{l.label}</span>
              <CaretRight className="text-muted shrink-0" aria-hidden="true" />
            </Link>
          </li>
        ))}
      </ul>
    </div>
  </div>
  );
};

// The list of sections, with the subject switcher on top. The same list sits in the side column and in the phone drawer.
// slideId: the desktop list and the phone drawer each slide their own highlight
const SectionList = ({ subject, subjectTitle, sections, activeId, onPick, slideId }) => {
  const navigate = useNavigate();
  const subjectId = useId();
  const calm = useReducedMotion();
  const summary = useNotesSummary();
  const subjects = summary ? Object.values(summary) : [];
  return (
    <div className="text-left">
      <label htmlFor={subjectId} className="mb-1.5 block font-code text-xs uppercase tracking-[0.14em] text-muted">Subject</label>
      {subjects.length > 1 ? (
        <SelectField
          id={subjectId}
          value={subject}
          options={subjects.map((s) => ({ value: s.subjectSlug, label: s.subject || s.subjectSlug }))}
          onValueChange={(v) => { onPick?.(); navigate(`/notes/${v}`); }}
          className="!bg-card font-semibold"
        />
      ) : (
        <p id={subjectId} className="min-h-[44px] content-center text-sm font-semibold text-fg">{subjectTitle}</p>
      )}
      <p className="mb-2 mt-5 font-code text-xs uppercase tracking-[0.14em] text-muted">{sections.length} sections</p>
      <nav aria-label="Sections">
        <ol className="space-y-0.5">
          {sections.map((s, i) => {
            const isActive = s.id === activeId;
            return (
              <li key={s.id}>
                <Link
                  to={`/notes/${subject}/${s.id}`}
                  onClick={onPick}
                  aria-current={isActive ? 'page' : undefined}
                  title={`${s.title} (${s.readMinutes} min)`}
                  className={`relative flex min-h-[44px] items-start gap-3 rounded-xl px-3 py-2.5 text-sm leading-snug transition-colors ${
                    isActive ? 'font-semibold text-brand' : 'text-muted hover:bg-ink/[0.05] hover:text-fg'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      aria-hidden="true"
                      layoutId={calm ? undefined : slideId}
                      className="absolute inset-0 -z-10 rounded-xl bg-brand/12"
                      transition={SPRING.smooth}
                    />
                  )}
                  <span className="w-5 shrink-0 text-right font-ui text-xs leading-[1.4rem] opacity-70">{i + 1}</span>
                  <span>{s.title}</span>
                </Link>
              </li>
            );
          })}
        </ol>
      </nav>
    </div>
  );
};

export default function NotesDetail() {
  const { subject, sectionId } = useParams();
  const { hash } = useLocation();
  const { data: noteConfig, loading, error } = useNotes(subject);
  const gate = useLoadingGate(loading);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isOutlineOpen, setIsOutlineOpen] = useState(false);

  // Native dialogs share the document scroll lock in index.css; only the breakpoint is local.
  useEffect(() => {
    if (!isSidebarOpen) return undefined;
    const desktop = window.matchMedia('(min-width: 1024px)');
    const closeOnDesktop = () => { if (desktop.matches) setIsSidebarOpen(false); };
    desktop.addEventListener('change', closeOnDesktop);
    return () => {
      desktop.removeEventListener('change', closeOnDesktop);
    };
  }, [isSidebarOpen]);

  // A new section starts at the top of the page
  useEffect(() => {
    window.scrollTo({ top: 0 });
  }, [subject, sectionId]);

  // The API may arrive after the browser's initial hash scroll. Restore the
  // exact old anchor once its content is mounted, below the floating navigation.
  useEffect(() => {
    if (gate !== 'ready' || !hash || !noteConfig) return undefined;
    let id;
    try { id = decodeURIComponent(hash.slice(1)); } catch { return undefined; }
    const frame = requestAnimationFrame(() => document.getElementById(id)?.scrollIntoView({ block: 'start', behavior: 'instant' }));
    return () => cancelAnimationFrame(frame);
  }, [gate, hash, noteConfig, sectionId]);

  if (gate === 'blank' || gate === 'skeleton') return <SkeletonNotesDetail />;

  if (error || !noteConfig) {
    return <PageErrorState title="Failed to load notes" message={error || "Notes not found"} backTo="/notes" />;
  }

  const { sections, subject: subjectTitle } = noteConfig;
  // /notes/os opens the first section; /notes/os/<id> opens that one
  const index = sectionId ? sections.findIndex((s) => s.id === sectionId) : 0;
  if (index === -1) {
    return <PageErrorState title="Section not found" message="This section is not in these notes." backTo={`/notes/${subject}`} backLabel="Back to the notes" />;
  }
  const section = sections[index];
  const prevSection = sections[index - 1] || null;
  const nextSection = section.links?.next ? sections.find((s) => s.id === section.links.next) || null : sections[index + 1] || null;
  const reviewed = Boolean(section.lastChecked);
  const reportHref = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(`Mistake in notes: ${section.title} (${section.id})`)}`;
  const listProps = { subject, subjectTitle, sections, activeId: section.id, onPick: () => setIsSidebarOpen(false) };
  const pilot = notesLessons.find(lesson => lesson.sectionId === section.id);

  return (
    <div className="learning-surface notes-surface notes-reader relative">
      <div className="notes-module-bar"><Link to="/notes">CS Notes</Link><span>Engineering notes for core CS subjects</span><button type="button" aria-haspopup="dialog" aria-expanded={isOutlineOpen} onClick={() => setIsOutlineOpen(true)}>In this section ↓</button></div>
      {isOutlineOpen && <PlanDialog title="In this section" placement="drawer" onClose={() => setIsOutlineOpen(false)}><OnThisPage outline={outlineOf(section)} onPick={() => setIsOutlineOpen(false)} /></PlanDialog>}
      <div className="learning-reader-grid relative z-10 mx-auto">

        {/* ── Phone: the section list opens as a drawer ── */}
        <div className="lg:hidden sticky top-24 z-30 -mx-4 mb-6 flex items-center justify-between gap-3 border-b border-ink/[0.1] bg-canvas/85 px-4 py-2 backdrop-blur-xl">
          <div className="min-w-0 text-left">
            <p className="font-ui text-xs font-semibold text-muted">{subjectTitle}</p>
            <p className="truncate text-sm font-semibold text-fg">{section.title}</p>
          </div>
          <button
            type="button"
            onClick={() => setIsSidebarOpen(true)}
            aria-haspopup="dialog"
            aria-expanded={isSidebarOpen}
            className="flex min-h-[44px] shrink-0 items-center gap-1.5 rounded-xl border border-ink/[0.12] bg-card px-3.5 text-sm font-medium text-fg-2 transition-colors hover:text-fg"
          >
            <List className="text-sm" aria-hidden="true" />
            Sections
          </button>
        </div>

        {isSidebarOpen && (
          <PlanDialog title="Sections" placement="drawer" onClose={() => setIsSidebarOpen(false)}>
            <Link to="/notes" onClick={() => setIsSidebarOpen(false)} className="mb-4 flex min-h-[44px] items-center gap-1.5 text-sm text-muted hover:text-fg">
              <CaretLeft aria-hidden="true" /> All subjects
            </Link>
            <SectionList {...listProps} slideId="section-slide-drawer" />
          </PlanDialog>
        )}

        {/* ── Desktop: the section list stays beside the article ── */}
        <aside className="notes-sidebar hidden lg:block">
          <div className="learning-reader-side pb-6">
            <Link to="/notes" className="mb-4 inline-flex min-h-[44px] items-center gap-1.5 text-sm text-muted transition-colors hover:text-fg">
              <CaretLeft aria-hidden="true" /> All subjects
            </Link>
            <SectionList {...listProps} slideId="section-slide-side" />
          </div>
        </aside>

        {/* ── The article: one section ── */}
        <div className="min-w-0 pb-4">
          <div key={section.id} className="learning-reader-article">
            <div className="mb-5 flex items-center gap-1.5 font-ui text-xs text-muted">
              <Link to="/notes" className="transition-colors hover:text-fg-2">{subjectTitle}</Link>
              <CaretRight className="text-xs" aria-hidden="true" />
              <span className="truncate text-fg-2">{section.title}</span>
            </div>

            <p className="learning-eyebrow">CS Notes · Section {String(index + 1).padStart(2, '0')}</p>
            <h1 className="mb-4 text-left font-display text-3xl font-black leading-[1.08] tracking-[-0.04em] text-fg md:text-5xl">{section.title}</h1>

            <div className="mb-10 flex flex-wrap items-center gap-x-4 gap-y-1 border-b border-ink/[0.1] pb-5 font-ui text-sm text-muted">
              <span className="flex items-center gap-1.5"><Clock aria-hidden="true" /> {section.readMinutes} min read</span>
              {reviewed && <span className="flex items-center gap-1.5"><Check className="text-ok" aria-hidden="true" /> Last checked {formatDate(section.lastChecked)}</span>}
              <a href={reportHref} className="flex min-h-[44px] items-center gap-1.5 text-fg-3 transition-colors hover:text-brand"><Flag aria-hidden="true" /> Report a mistake</a>
            </div>

            {pilot && <a className="notes-pilot-entry" href={`#lesson-${pilot.id}`}>Work through an example: {pilot.title} <CaretRight aria-hidden="true" /></a>}
            {reviewed && <details id="notes-section-contents" key={`outline-${section.id}`} className="learning-outline notes-mobile-outline">
              <summary>In this section · {section.topics.length} topics</summary>
              <nav aria-label="In this section">{outlineOf(section).flatMap(item => [item, ...(item.sub || [])]).map(item => <a key={item.id} href={`#${item.id}`}>{item.label}</a>)}</nav>
            </details>}
            {reviewed ? <ReviewedSection key={section.id} section={section} /> : <LegacySection section={section} />}
            <details className="mt-10 border-y border-ink/10 py-3">
              <summary className="text-sm font-semibold">Sources and review</summary>
              <p className="my-3 text-sm leading-relaxed text-muted">The check date records a technical self-check, not independent review or proof of interview readiness. These subject references are useful refreshers; they are not citations for every claim in this section.</p>
              <ul>{(subjectReferences[subject] || []).map(source => <li key={source.url}><a className="inline-flex min-h-11 items-center text-sm text-brand underline underline-offset-4" href={source.url} target="_blank" rel="noopener noreferrer">{source.title} ↗</a></li>)}</ul>
            </details>

            {section.id === 'dbms-sql' && (
              <aside className="my-8 border-l-2 border-brand pl-5">
                <p className="mb-3 text-fg-2">Want to practise with tables, queries and checked results?</p>
                <Link to="/sql" className="inline-flex min-h-[44px] items-center gap-2 font-semibold text-brand">
                  Open SQL learning and practice <CaretRight aria-hidden="true" />
                </Link>
              </aside>
            )}

            <AskPrepStack subject={subject} heading={`Ask about ${subjectTitle}`} />

            <div className="mt-14 grid grid-cols-1 gap-4 border-t border-ink/[0.1] pt-8 sm:grid-cols-2">
              {prevSection ? (
                <Link to={`/notes/${subject}/${prevSection.id}`} className="group flex flex-col items-start rounded-2xl border border-ink/[0.1] bg-card p-4 text-left transition-[border-color,transform] duration-200 hover:border-ink/[0.22] active:scale-[0.99]">
                  <span className="mb-1 flex items-center gap-1.5 font-ui text-xs text-muted"><CaretLeft className="transition-transform group-hover:-translate-x-0.5" aria-hidden="true" /> Previous section</span>
                  <span className="w-full text-sm font-semibold text-fg-2 group-hover:text-fg">{prevSection.title}</span>
                </Link>
              ) : <div />}
              {nextSection ? (
                <Link to={`/notes/${subject}/${nextSection.id}`} className="group flex flex-col items-end rounded-2xl border border-ink/[0.1] bg-card p-4 text-right transition-[border-color,transform] duration-200 hover:border-brand/40 active:scale-[0.99] sm:col-start-2">
                  <span className="mb-1 flex items-center gap-1.5 font-ui text-xs text-muted">Next section <CaretRight className="text-brand transition-transform group-hover:translate-x-0.5" aria-hidden="true" /></span>
                  <span className="w-full text-sm font-semibold text-fg-2 group-hover:text-fg">{nextSection.title}</span>
                </Link>
              ) : <div />}
            </div>
          </div>
        </div>

        {reviewed && <aside className="notes-right-sidebar hidden xl:block"><div className="learning-reader-side pb-6"><OnThisPage key={section.id} outline={outlineOf(section)} /></div></aside>}
      </div>
    </div>
  );
}
