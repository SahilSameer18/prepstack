import { ArrowRight, CaretDown } from '@phosphor-icons/react';
import { Link } from 'react-router-dom';
import { buildMapRows, coreStepNumber, roadmapViewSearch } from './roadmapMapModel';
import { previewFragment } from './roadmapPreview';
import styles from './RoadmapMap.module.css';

function StepSummary({ roadmap, step, search, id, onRead, compact = false }) {
  const number = coreStepNumber(roadmap.steps, step.id);
  const prerequisites = step.prerequisites.map(prerequisite =>
    roadmap.steps.find(item => item.id === prerequisite)?.title || prerequisite);
  const topicLink = group => ({
    search: roadmapViewSearch(search, 'read'),
    hash: previewFragment(step.id, group?.id),
  });
  const topic = (group, index) => (
    <li key={group.id}>
      <Link to={topicLink(group)} onClick={() => onRead(true)} className={styles.topicLink}>
        <span aria-hidden="true">{index + 1}.</span>
        <span>
          <span className={styles.topicTitle}>{group.title}{group.depth === 'optional' && <small>Optional</small>}</span>
          <span className={styles.topicSummary}>{group.activity.summary}</span>
        </span>
      </Link>
    </li>
  );

  return (
    <section id={id} aria-label="Selected step" className={styles.summary}>
      <p className={styles.selectedLabel}>{number ? `Step ${String(number).padStart(2, '0')}` : 'Optional step'} · Selected</p>
      <h2 className={styles.summaryTitle}>{step.title}</h2>
      <p className={styles.goal}>{step.goal}</p>
      {prerequisites.length > 0 && <p className={styles.prerequisites}><strong>Before this:</strong> {prerequisites.join(', ')}.</p>}
      <h3 className={styles.topicsTitle}>Topics in this step</h3>
      <ol className={styles.topics}>{(compact ? step.groups.slice(0, 3) : step.groups).map(topic)}</ol>
      {compact && step.groups.length > 3 && <details key={step.id} className={styles.moreTopics}>
        <summary>+ {step.groups.length - 3} more topics<CaretDown aria-hidden="true" size={16} /></summary>
        <ol start={4} className={styles.topics}>{step.groups.slice(3).map((group, index) => topic(group, index + 3))}</ol>
      </details>}
      <Link to={topicLink()} onClick={() => onRead(false)} className={`amber-specular-button ${styles.openStep}`}>Open step<ArrowRight aria-hidden="true" size={18} /></Link>
      <p className={styles.openHint}>Open the reading, tasks and resources for this step.</p>
    </section>
  );
}

export default function RoadmapMap({ roadmap, selected, search, onSelect, onRead }) {
  const rows = buildMapRows(roadmap.steps);
  const optional = rows.flatMap(row => row.branches);
  const renderNode = (step, number, inlineDetails = true) => {
    const active = selected.id === step.id;
    return (
      <>
        <button type="button" aria-label={step.title} aria-pressed={active}
          aria-expanded={active} aria-controls={active ? 'map-details-mobile map-details-desktop' : undefined}
          onClick={() => onSelect(step.id)}
          className={`${styles.node} ${!number ? styles.optionalNode : ''} ${active ? styles.selectedNode : ''}`}>
          {number && <span aria-hidden="true" className={styles.number}>{String(number).padStart(2, '0')}</span>}
          <span className={styles.nodeText}>
            <span className={styles.nodeTitle}>{step.title}</span>
            <span className={styles.nodeTopics}>{step.groups.slice(0, 2).map(group => group.title).join(' · ')}{step.groups.length > 2 ? ` · +${step.groups.length - 2} more` : ''}</span>
            {number === 1 && <span className={styles.start}>Start here</span>}
          </span>
          <ArrowRight aria-hidden="true" className={styles.nodeArrow} size={16} />
        </button>
        {active && inlineDetails && <div className={styles.mobileDetails}>
          <StepSummary key={step.id} roadmap={roadmap} step={step} search={search} id="map-details-mobile" onRead={onRead} compact />
        </div>}
      </>
    );
  };

  return (
    <div className={styles.workspace}>
      <div className={`${styles.canvas} ${optional.length ? styles.branchingCanvas : styles.routeCanvas}`}>
        <div className={styles.canvasHeading}>
          <h2>Your learning path</h2>
          <span>{rows.length} core steps{optional.length ? ` · ${optional.length} optional` : ''}</span>
        </div>
        <nav aria-label="Visual learning path">
          <ol className={styles.path}>
            {rows.map(({ step, number, branches }) => (
              <li key={step.id} className={styles.row} style={{ '--map-row': Math.ceil(number / 2) }}>
                <div className={styles.coreNode}>{renderNode(step, number)}</div>
                {branches.length > 0 && <div className={styles.branches}>
                  <p className={styles.branchLabel}>Optional extensions</p>
                  <ul className={styles.branchList}>{branches.map(branch => (
                    <li key={branch.id}>{renderNode(branch, null, false)}</li>
                  ))}</ul>
                </div>}
              </li>
            ))}
          </ol>
          {optional.length > 0 && <div className={styles.mobileBranches}>
            <p className={styles.branchLabel}>Optional extensions</p>
            <p className={styles.optionalHint}>Explore these when they help your goal. Select one to see what to learn first.</p>
            <ul className={styles.branchList}>{optional.map(step => <li key={step.id}>{renderNode(step)}</li>)}</ul>
          </div>}
        </nav>
        <p className={styles.legend}><span><i aria-hidden="true" />Suggested order</span><span><i aria-hidden="true" className={styles.dashed} />Optional extension</span></p>
        <p className={styles.legendNote}>You can explore any step. Select one to see its topics.</p>
      </div>
      <div className={styles.desktopDetails}>
        <StepSummary key={selected.id} roadmap={roadmap} step={selected} search={search} id="map-details-desktop" onRead={onRead} />
      </div>
    </div>
  );
}
