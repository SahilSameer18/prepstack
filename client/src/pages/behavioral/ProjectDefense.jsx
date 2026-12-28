import { useState } from 'react';
import { projectDefense } from '../../data/projectDefense';
import { answerChecks } from '../../data/behavioralPractice';
import SelectField from '../../components/ui/SelectField';
import { CopyButton, SelfReview } from './PracticeTools';
import styles from './Behavioral.module.css';

export default function ProjectDefense({ drafts, onDraft }) {
  const [areaId, setAreaId] = useState(projectDefense[0].id);
  const area = projectDefense.find((item) => item.id === areaId);
  const draft = drafts[areaId] || '';

  return <div>
    <div className={styles.defenseIntro}><div><span className={styles.chapter}>Explain what you built</span><h2>Know your project beyond the demo.</h2>
      <p>Start with one project you can explain honestly. Work through these areas at your level. If you have not implemented something, describe the limit and what you would check next.</p></div>
      <div className={styles.note}><strong>For 0–4 years of experience</strong><p>Students can use coursework or personal projects. With work experience, add real constraints, decisions and outcomes. Never invent scale or confidential incidents.</p></div></div>
    <label className={`${styles.field} ${styles.areaPicker}`}>Choose an area
      <SelectField aria-label="Project defense area" value={areaId} onValueChange={setAreaId}
        options={projectDefense.map((item, index) => ({ value: item.id, label: `${String(index + 1).padStart(2, '0')} · ${item.title}` }))} />
    </label>
    <div className={styles.defenseLayout} key={area.id}>
      <section className={styles.questionContent}>
        <h3 className={styles.areaTitle}>{area.title}</h3>
        <ol className={styles.defensePrompts}>{area.prompts.map((prompt, index) => <li key={prompt}><span>{['Start here', 'Follow-up', 'Go deeper'][index]}</span><p>{prompt}</p></li>)}</ol>
        <div className={styles.example}><h3>Small-project example</h3><p>{area.example}</p><p className={styles.small}>Fictional notice-board example. Adapt the reasoning to what you actually built.</p></div>
        <section className={styles.section}><h3>What you can show</h3><p>{area.evidence}</p></section>
        <p className={styles.note}><strong>Avoid: </strong>{area.avoid}</p>
      </section>
      <section className={styles.paper}>
        <h3>Your explanation</h3>
        <label className={styles.field}>Draft for {area.title.toLowerCase()}
          <textarea rows={10} maxLength={12000} value={draft} onChange={(event) => onDraft(areaId, event.target.value)} placeholder="Name the project, your contribution, the decision and any evidence or limitations." />
        </label>
        <p className={styles.small}>Not saved. Switching areas keeps this draft until you refresh or leave the page.</p>
        <div className={styles.actions}><CopyButton text={`${area.title}\n\n${draft}`} disabled={!draft.trim()} />
          <button type="button" className={styles.textButton} disabled={!draft} onClick={() => onDraft(areaId, '')}>Clear this draft</button></div>
        <SelfReview checks={answerChecks} name={`project-${area.id}`} />
        <p className={styles.small}>Self-review only. This does not run code, verify your project or predict an interview result.</p>
      </section>
    </div>
  </div>;
}
