import { strongerHelp } from './practiceAttempt';

// MainLayout remounts route content on navigation. Keep only non-personal help
// exposure in module memory so navigating away cannot erase it. A reload clears
// it; prior exposure then defaults to unknown. No browser storage or API writes.
const exposure = new Map();

export function rememberHelp(taskIds, help) {
  for (const id of taskIds) exposure.set(id, strongerHelp(exposure.get(id), help));
}

export function helpForTask(taskId) {
  return exposure.get(taskId) || 'none';
}
