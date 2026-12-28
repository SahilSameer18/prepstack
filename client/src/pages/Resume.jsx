import { useEffect, useRef } from 'react';
import { Link, useLocation, useNavigate, useSearchParams } from 'react-router-dom';
import { BookOpen, ArrowUpRight } from '@phosphor-icons/react';
import { motion, useReducedMotion } from 'framer-motion';
import SelectField from '../components/ui/SelectField';
import { destinations, stages } from '../data/resume/handbook';
import ResumeReading from './resume/ResumeReading';
import ResumeExamples from './resume/ResumeExamples';
import ResumeTemplates from './resume/ResumeTemplates';
import ResumeWorksheet from './resume/ResumeWorksheet';
import ResumeChecklist from './resume/ResumeChecklist';
import { resolveResumeSection } from './resume/resumeModel';
import styles from './resume/Resume.module.css';

export default function Resume() {
  const location = useLocation();
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const contentRef = useRef(null);
  const lastView = useRef('');
  const menuNavigated = useRef(false);
  const calm = useReducedMotion();
  const section = resolveResumeSection(location.search, location.hash);
  const defaultStage = ['basics', 'roles'].includes(section) ? 'student' : 'all';
  const stage = stages.some(item => item.value === params.get('experience')) ? params.get('experience') : defaultStage;
  const exampleId = location.hash === '#example' ? 'rahul-fresher' : params.get('example');

  function openSection(nextSection, example = null) {
    const next = new URLSearchParams(params);
    next.set('section', nextSection);
    next.delete('example');
    next.delete('template');
    if (example) next.set(nextSection === 'templates' ? 'template' : 'example', example);
    navigate({ pathname: '/resume', search: next.toString(), hash: '' });
  }

  function changeStage(value) {
    const next = new URLSearchParams(params);
    next.set('experience', value);
    navigate({ search: next.toString(), hash: location.hash }, { replace: true });
  }

  function selectSection(value) {
    menuNavigated.current = true;
    openSection(value);
  }

  function restoreMenuFocus(event) {
    if (!menuNavigated.current) return;
    // After navigation, focus the new content instead of letting Radix restore
    // the menu trigger after the reading-navigation effect has already run.
    event.preventDefault();
    menuNavigated.current = false;
    contentRef.current?.focus({ preventScroll: true });
  }

  useEffect(() => {
    // Move focus for reading navigation, never for an experience filter change.
    const view = `${section}-${exampleId || ''}`;
    const anchor = location.hash.slice(1);
    const target = anchor ? document.getElementById(anchor) : null;
    // Run after the layout's pathname-only ScrollToTop on a fresh deep link.
    let frame;
    if (target) frame = requestAnimationFrame(() => target.scrollIntoView({ block: 'start', behavior: 'instant' }));
    else if (lastView.current && lastView.current !== view) {
      contentRef.current?.focus({ preventScroll: true });
      contentRef.current?.scrollIntoView({ block: 'start', behavior: 'instant' });
    }
    lastView.current = view;
    return () => { if (frame) cancelAnimationFrame(frame); };
  }, [section, exampleId, location.hash]);

  return <div className={styles.shell}>
    <a className={styles.skipLink} href="#resume-content">Skip to resume content</a>
    <aside className={styles.sidebar}>
      <Link to="/resume" className={styles.sideTitle}><BookOpen aria-hidden="true" /> Resume Guide</Link>
      <p>A practical handbook for CSE/BCA students and software developers, including switchers. 0–4 YOE.</p>
      <nav aria-label="Resume guide sections">{destinations.map(item => <Link key={item.id} to={`/resume?section=${item.id}${params.has('experience') ? `&experience=${stage}` : ''}`} aria-current={section === item.id ? 'page' : undefined}>{item.label}</Link>)}</nav>
      <Link to="/behavioral" className={styles.sideFooter}>Behavioral & HR <ArrowUpRight aria-hidden="true" /></Link>
    </aside>
    <div className={styles.mobileNav}><span>Resume Guide</span><SelectField options={destinations.map(item => ({ value: item.id, label: item.label }))} value={section} onValueChange={selectSection} onCloseAutoFocus={restoreMenuFocus} aria-label="Section menu" /></div>
    <div className={styles.content} id="resume-content" ref={contentRef} tabIndex={-1}>
      <motion.div key={`${section}-${exampleId || ''}`} initial={calm ? false : { opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .22 }}>
        {section === 'examples' ? <ResumeExamples selectedId={exampleId} onSelect={id => openSection('examples', id)} onTemplate={id => openSection('templates', id)} stage={stage} onStageChange={changeStage} />
          : section === 'templates' ? <ResumeTemplates key={params.get('template') || 'engineering'} initialTemplate={params.get('template')} />
            : section === 'bullets' ? <ResumeWorksheet />
              : section === 'checklist' ? <ResumeChecklist />
                : <ResumeReading section={section} stage={stage} onStageChange={changeStage} navigate={openSection} />}
      </motion.div>
      <footer className={styles.pageFoot}>Guidance for 0–4 YOE. Examples are fictional; your facts come first. <a href="https://capd.mit.edu/resources/resumes-writing-about-your-skills/" target="_blank" rel="noopener noreferrer">Writing reference <ArrowUpRight aria-hidden="true" /></a></footer>
    </div>
  </div>;
}
