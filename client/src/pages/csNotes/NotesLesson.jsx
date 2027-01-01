import { useId, useState } from 'react';
import { ArrowLeft, ArrowRight, ArrowCounterClockwise } from '@phosphor-icons/react';

// The model owns every value. Motion only emphasizes the current row, never
// computes a result, advances a step or writes account evidence.
export default function NotesLesson({ lesson }) {
  const id = useId();
  const [step, setStep] = useState(0);
  const [alternative, setAlternative] = useState(false);
  const [choice, setChoice] = useState(null);
  const [checked, setChecked] = useState(false);
  const steps = alternative ? lesson.alternative.steps : lesson.steps;
  const final = step === steps.length - 1;
  const reset = () => { setStep(0); setChoice(null); setChecked(false); };
  return <section id={`lesson-${lesson.id}`} className="notes-lesson" aria-labelledby={`${id}-title`}>
    <p className="notes-lesson-kicker">Work through an example · not a saved quiz</p>
    <h4 id={`${id}-title`}>{lesson.title}</h4><p>{lesson.intro}</p>
    <p className="notes-model-assumptions"><strong>Model:</strong> {lesson.assumptions}</p>
    {!alternative && <fieldset className="notes-prediction"><legend>{lesson.prediction.question}</legend>
      {lesson.prediction.options.map((option, index) => <label key={option}><input type="radio" name={`${id}-prediction`} checked={choice === index} onChange={() => { setChoice(index); setChecked(false); }} /><span>{option}</span></label>)}
      <button type="button" disabled={choice === null} onClick={() => setChecked(true)}>Check my prediction</button>
      {checked && <p role="status" className="notes-prediction-feedback"><strong>{choice === lesson.prediction.answer ? 'That’s right.' : 'Not quite.'}</strong> {lesson.prediction.feedback[choice]}</p>}
    </fieldset>}
    <div className="notes-trace" role="region" aria-label={alternative ? lesson.alternative.title : 'Worked example trace'} tabIndex={0}>
      <table><caption>{alternative ? lesson.alternative.title : 'Follow the operations in order'}</caption><thead><tr><th scope="col">Step</th>{lesson.columns.map(column => <th scope="col" key={column}>{column}</th>)}</tr></thead>
        <tbody>{steps.slice(0, step + 1).map((row, index) => <tr key={`${alternative}-${index}`} data-current={index === step} aria-current={index === step ? 'step' : undefined}><th scope="row">{index === 0 ? 'Before' : index}</th>{row.cells.map((cell, i) => <td key={i} data-label={lesson.columns[i]}>{cell}</td>)}</tr>)}</tbody>
      </table>
    </div>
    <p className="notes-step-explanation" aria-live="polite" aria-atomic="true">{steps[step].explanation}</p>
    <div className="notes-trace-controls"><button type="button" disabled={step === 0} onClick={() => setStep(value => value - 1)}><ArrowLeft aria-hidden="true" /> Previous</button><span>Step {step} of {steps.length - 1}</span><button type="button" onClick={reset}><ArrowCounterClockwise aria-hidden="true" /> Replay</button><button type="button" disabled={final} onClick={() => setStep(value => value + 1)}>Next <ArrowRight aria-hidden="true" /></button></div>
    {final && <div className="notes-trace-resolution">{alternative && <p>{lesson.alternative.explanation}</p>}<button type="button" onClick={() => { setAlternative(value => !value); setStep(0); }}>{alternative ? 'Return to the first example' : lesson.alternative.title} <ArrowRight aria-hidden="true" /></button></div>}
    <details className="notes-trace-text"><summary>Read the complete example without stepping</summary><ol>{steps.map((row, index) => <li key={index}><strong>{index === 0 ? 'Before' : `Step ${index}`}:</strong> {row.cells.map((cell, i) => `${lesson.columns[i]}: ${cell}`).join(' · ')}<p>{row.explanation}</p></li>)}</ol></details>
    <details className="notes-lesson-sources"><summary>Sources for this example</summary><ul>{lesson.sources.map(source => <li key={source.url}><a href={source.url} target="_blank" rel="noopener noreferrer">{source.title} ↗</a></li>)}</ul></details>
  </section>;
}
