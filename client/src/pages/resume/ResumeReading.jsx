import { Link } from 'react-router-dom';
import { ArrowRight } from '@phosphor-icons/react';
import Accordion from '../../components/ui/Accordion';
import { basics, sections, roleVariants, goodHabits, commonProblems } from '../../data/resumeGuide';
import { engineeringAreas, stageGuidance, stages } from '../../data/resume/handbook';
import examples from '../../data/resume/examples.json';
import ResumePaper from './ResumePaper';
import styles from './Resume.module.css';

function ExperiencePicker({ stage, onStageChange }) {
  return <div className={styles.stagePicker} role="group" aria-label="Your experience">{stages.filter(item => item.value !== 'all').map(item => <button key={item.value} type="button" aria-pressed={stage === item.value} onClick={() => onStageChange(item.value)}>{item.label.replace(' guidance', '')}</button>)}</div>;
}

export default function ResumeReading({ section, stage, onStageChange, navigate }) {
  if (section === 'engineering') return <>
    <h1>Show engineering work</h1><p className={styles.lead}>Name the problem, your change and how you checked it. You do not need a dramatic number to explain useful work.</p>
    <p className={styles.note}>These examples are fictional. Keep claims you can support. Local tests, shipped features and production results are different kinds of evidence.</p>
    {engineeringAreas.map(area => <Accordion key={area.id} title={area.title} flat>
      <p>{area.meaning}</p><h3>What to collect</h3><p>{area.collect}</p>
      <div className={styles.comparison}><p><strong>Weak:</strong> {area.weak}</p><p><strong>More specific:</strong> {area.strong}</p></div>
      <h3>Another honest option</h3><p>{area.alternative}</p><h3>Be ready to explain</h3><p>{area.question}</p><p className={styles.note}>{area.mistake}</p>
    </Accordion>)}
  </>;
  if (section === 'sections') return <>
    <h1>Build each section</h1><p className={styles.lead}>Keep sections that support your application. These examples are invented; replace their details with yours.</p>
    <p className={styles.note}>Students can lead with education and projects. Relevant experience usually leads once you have it. A short summary is optional: explain your role and relevant work, not generic ambitions.</p>
    {sections.map(item => <div key={item.id} id={item.id} className={styles.anchor}><Accordion title={item.title} flat>
      <p>{item.recruiterScan}</p><ul>{item.tips.map(tip => <li key={tip}>{tip}</li>)}</ul>
      <h3>Weak and stronger examples</h3>{item.beforeAfter.map(pair => <div className={styles.comparison} key={pair.weak}><p><strong>Weak:</strong> {pair.weak}</p><p><strong>Stronger:</strong> {pair.strong}</p><p>{pair.why}</p></div>)}
      <h3>Common mistakes</h3><ul>{item.mistakes.map(mistake => <li key={mistake}>{mistake}</li>)}</ul>
      <h3>Fictional section example</h3><pre className={styles.textExample}>{item.example}</pre><p className={styles.small}>{item.analyzerNote}</p>
    </Accordion></div>)}
  </>;
  if (section === 'roles') return <>
    <h1>Focus on the role</h1><p className={styles.lead}>Use the job description to choose relevant facts. Do not add tools you have not used.</p>
    <ExperiencePicker stage={stage} onStageChange={onStageChange} />
    <p className={styles.note}>{stageGuidance[stage]} Career switcher? Keep relevant earlier work, label it accurately and explain your software projects.</p>
    <div className={styles.roleGrid}>{roleVariants.map(item => <section key={item.role}><h2>{item.role}</h2><h3>Skills</h3><p>{item.skills}</p><h3>Projects and work</h3><p>{item.projects}</p></section>)}</div>
    <p className={styles.note}>For 3–4 YOE, explain actual ownership, a decision and its trade-off. You do not need management or system-wide architecture claims.</p>
  </>;
  const preview = examples.find(example => example.id === (stage === 'student' || stage === 'all' ? 'aarav-student' : stage === '0-1' ? 'rahul-fresher' : 'meera-backend'));
  return <>
    <h1>Resume Guide</h1><p className={styles.lead}>Choose an example. Understand each line. Make it yours.</p>
    <ExperiencePicker stage={stage} onStageChange={onStageChange} />
    <div className={styles.overview}>
      <div><h2>Start with the work you have.</h2><p>{stageGuidance[stage]}</p><p>Show what you built, how it works and what you checked. Use words you can explain in an interview.</p>
        <div className={styles.actionStack}><button type="button" className={`amber-specular-button ${styles.primary}`} onClick={() => navigate('examples')}>Browse examples <ArrowRight aria-hidden="true" /></button><button type="button" className={styles.secondary} onClick={() => navigate('templates')}>Choose a template</button><a className={styles.secondary} href="#before-you-write">Read the basics</a></div>
      </div>
      <div className={styles.overviewPaper}><ResumePaper example={preview} compact family={preview.template} highlight={preview.sections.flatMap(item => item.lines).find(line => line.startsWith('- '))} /><span className={styles.heroCallout}>Show what you built and how it works.</span><p className={styles.small}>Fictional example</p></div>
    </div>
    <div className={styles.startStrip}><strong>A practical starting point</strong><button type="button" onClick={() => navigate('sections')}>Choose relevant sections <ArrowRight aria-hidden="true" /></button><button type="button" onClick={() => navigate('bullets')}>Describe your contribution <ArrowRight aria-hidden="true" /></button><button type="button" onClick={() => navigate('checklist')}>Check the exported file <ArrowRight aria-hidden="true" /></button></div>
    <section className={styles.readingSection} id="before-you-write"><h2>Before you write</h2><p>Your resume describes relevant work. It is not independent proof of skill or a promise of an interview.</p>
      {basics.map(item => <div className={styles.anchor} id={item.id} key={item.id}><Accordion title={item.title} flat>{item.paragraphs.map(text => <p key={text}>{text}</p>)}{item.steps && <ol>{item.steps.map(text => <li key={text}>{text}</li>)}</ol>}{item.afterSteps && <p>{item.afterSteps}</p>}</Accordion></div>)}
    </section>
    <section className={styles.readingSection} id="habits"><h2>Good habits and common problems</h2><div className={styles.roleGrid}><div><h3>Keep doing</h3><ul>{goodHabits.map(text => <li key={text}>{text}</li>)}</ul></div><div><h3>Watch for</h3><ul>{commonProblems.map(text => <li key={text}>{text}</li>)}</ul></div></div></section>
    <section className={styles.readingSection}><h2>Help your application reach the right person</h2><ol><li>Follow the job’s application instructions and show relevant work early.</li><li>If someone knows your work, ask whether they are comfortable giving a genuine referral. Do not pressure strangers.</li><li>When appropriate, send a hiring manager a short message naming the role, a relevant contribution and your application link. Respect a refusal or no response.</li><li>Review spelling, links and the final export. A rejection alone does not tell you which part of hiring failed.</li></ol><p>These are options, not guarantees. Advice from experienced engineers does not establish the same results for students.</p></section>
    <section className={styles.readingSection}><h2>Want a job-specific comparison?</h2><p>You can use this handbook on its own. The Role Analyzer is optional and its suggestions need your review.</p><Link to="/analyzer" className={styles.textButton}>Open Role Analyzer <ArrowRight aria-hidden="true" /></Link></section>
  </>;
}
