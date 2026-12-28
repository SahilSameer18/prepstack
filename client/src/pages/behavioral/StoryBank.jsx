import { CATEGORIES } from '../../data/behavioralQuestions';
import SelectField from '../../components/ui/SelectField';
import { storyFields, storyText } from './behavioralModel';
import { CopyButton } from './PracticeTools';
import styles from './Behavioral.module.css';

export default function StoryBank({ stories, selectedId, onSelect, onAdd, onUpdate, onClear }) {
  const story = stories.find((item) => item.id === selectedId) || stories[0];

  function toggleCompetency(name) {
    const next = story.competencies.includes(name)
      ? story.competencies.filter((item) => item !== name) : [...story.competencies, name];
    onUpdate(story.id, { competencies: next });
  }

  return <div className={styles.storyLayout}>
    <aside className={styles.storyIntro}>
      <span className={styles.chapter}>Your experiences</span>
      <h2>You already have somewhere to start.</h2>
      <p>A class project, a club, helping someone learn, a personal project or work can give you a real story. You do not need a production incident.</p>
      <p>Keep one event per story. A story can show more than one skill; reuse it only when it actually answers the question.</p>
      <div className={styles.note}><strong>Only in this page</strong><p>No device or account storage. Refreshing or leaving clears these stories. Copy first if you want to keep them. Do not include secrets or private employer details.</p></div>
      <button type="button" className={styles.secondary} onClick={onAdd} disabled={stories.length >= 10}>+ Add another story</button>
      {stories.length >= 10 && <p className={styles.small}>Keep up to ten stories open here. Copy and clear a story to reuse its space.</p>}
    </aside>
    <section className={styles.paper} aria-label="Story worksheet">
      <label className={styles.field}>Choose a story
        <SelectField aria-label="Choose a story" value={String(story.id)} onValueChange={(value) => onSelect(Number(value))}
          options={stories.map((item, index) => ({ value: String(item.id), label: item.title.trim() || `Untitled story ${index + 1}` }))} />
      </label>
      <label className={styles.field}>Where did it happen?
        <SelectField aria-label="Story context" value={story.context} onValueChange={(value) => onUpdate(story.id, { context: value })}
          options={['Coursework', 'Personal project', 'Club or volunteering', 'Internship', 'Work'].map((value) => ({ value, label: value }))} />
      </label>
      {storyFields.map(([key, label]) => <label className={styles.field} key={key}>{label}
        {key === 'title'
          ? <input value={story[key]} maxLength={120} onChange={(event) => onUpdate(story.id, { [key]: event.target.value })} placeholder="For example: fixing our project setup" />
          : <textarea rows={key === 'action' ? 4 : 2} value={story[key]} maxLength={4000} onChange={(event) => onUpdate(story.id, { [key]: event.target.value })} />}
      </label>)}
      <fieldset className={styles.competencies}><legend>Which skills does this story show?</legend>
        <p className={styles.small}>Choose only what the story supports. These are your own labels, not verified skills.</p>
        {CATEGORIES.map((name) => <label key={name}><input type="checkbox" checked={story.competencies.includes(name)} onChange={() => toggleCompetency(name)} />{name}</label>)}
      </fieldset>
      <div className={styles.actions}><CopyButton text={storyText(story)} disabled={!storyFields.some(([key]) => story[key].trim())} />
        <button type="button" className={styles.textButton} onClick={() => onClear(story.id)}>Clear this story</button></div>
    </section>
  </div>;
}
