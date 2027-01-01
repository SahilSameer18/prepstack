import { strongerHelp } from './practiceAttempt';

const PREFIX = 'prepstack-thinking-help:';
const LIMIT = 256;
const scopes = new Map();

function scopeFor(owner) {
  const key = String(owner || 'guest');
  if (scopes.has(key)) return scopes.get(key);
  const scope = { entries: new Map(), overflow: false };
  try {
    const raw = sessionStorage.getItem(PREFIX + encodeURIComponent(key));
    if (raw && raw.length <= 40000) {
      const stored = JSON.parse(raw);
      if (stored.version === 1 && Array.isArray(stored.entries)) {
        for (const entry of stored.entries.slice(0, LIMIT)) {
          if (Array.isArray(entry) && /^[a-zA-Z0-9_-]{1,100}$/.test(entry[0])
            && ['hinted', 'solution-seen'].includes(entry[1])) scope.entries.set(entry[0], entry[1]);
        }
        scope.overflow = stored.overflow === true || stored.entries.length > LIMIT;
      }
    }
  } catch { /* Memory fallback keeps practice usable when tab storage is blocked. */ }
  scopes.set(key, scope);
  return scope;
}

// Keep only bounded help flags, never answers, personal notes or scratchpads.
// Account scopes prevent one person's help from changing another person's label.
export function rememberHelp(taskIds, help, owner = 'guest') {
  const scope = scopeFor(owner);
  for (const id of taskIds) {
    if (!/^[a-zA-Z0-9_-]{1,100}$/.test(id)) continue;
    if (!scope.entries.has(id) && scope.entries.size >= LIMIT) {
      scope.overflow = true;
      continue;
    }
    const next = strongerHelp(scope.entries.get(id), help);
    if (next !== 'none') scope.entries.set(id, next);
  }
  try {
    sessionStorage.setItem(PREFIX + encodeURIComponent(String(owner || 'guest')),
      JSON.stringify({ version: 1, entries: [...scope.entries], overflow: scope.overflow }));
    return true;
  } catch { return false; }
}

export function helpForTask(taskId, owner = 'guest') {
  const scope = scopeFor(owner);
  // Overflow must not silently erase known assistance and imply independence.
  return scope.entries.get(taskId) || (scope.overflow ? 'hinted' : 'none');
}
