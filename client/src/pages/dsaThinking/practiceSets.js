import linear from './content/linear/manifest.json' with { type: 'json' };
import advanced from './content/advanced/manifest.json' with { type: 'json' };

const families = [...linear, ...advanced];
const core = families.filter(entry => entry.patternId !== 'range-structures');

// Fixed neutral IDs keep mixed practice deterministic and inspectable. Neither
// an attempt order nor clicking feedback becomes a stored completion or score.
export const practiceSets = ['Fresh practice', 'Changed assumptions', 'Revisit later'].flatMap((title, round) =>
  Array.from({ length: 5 }, (_, group) => ({
    id: `mixed-${round + 1}-${group + 1}`,
    title: `${title} ${group + 1}`,
    description: round === 2
      ? 'Return after a day or two if useful. Revisit timing is your choice; no reminder or independent-work claim is recorded.'
      : 'Explain your approach and tests before opening feedback. These tasks do not reveal their pattern family.',
    taskIds: core.filter((_, index) => index % 5 === group).map(entry => entry.taskIds[round]),
  })),
);
practiceSets.push({
  id: 'reference-check', title: 'Optional reference checks',
  description: 'Compare advanced structure choices and baseline outputs. This is not a full advanced implementation set.',
  taskIds: families.find(entry => entry.patternId === 'range-structures').taskIds,
}, {
  id: 'rehearsal', title: 'Optional interview rehearsal',
  description: 'Think aloud: clarify inputs, derive a baseline, justify changes, implement in your own editor and test boundaries. Choose your own timing; feedback is self-review.',
  taskIds: ['dev-dsa-check-046', 'dev-dsa-check-003', 'dev-dsa-check-055', 'dev-dsa-check-071', 'dev-dsa-check-088'],
});

export function practiceQueue(setId, taskId) {
  const set = practiceSets.find(entry => entry.id === setId);
  const index = set?.taskIds.indexOf(taskId) ?? -1;
  if (index < 0) return null;
  const nextId = set.taskIds[index + 1];
  return { set, index, nextPath: nextId ? `/dsa/practice/${nextId}?set=${set.id}` : null };
}
