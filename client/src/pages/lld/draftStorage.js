const PREFIX = 'prepstack:lld:draft:';
export const MAX_DRAFT_LENGTH = 4000;
const MAX_TOTAL_LENGTH = 128000;

export function draftKey(id, version) {
  if (!/^lld-[a-z0-9-]+$/.test(id) || !Number.isSafeInteger(version) || version < 1) {
    throw new Error('Invalid LLD draft identity');
  }
  return `${PREFIX}${id}:v${version}`;
}

export function tabStorage() {
  try {
    return window.sessionStorage;
  } catch {
    return null;
  }
}

export function readDraft(storage, key) {
  if (!storage) return { text: '', persisted: false };
  try {
    const raw = storage.getItem(key);
    if (raw === null) return { text: '', persisted: true };
    // JSON can escape one character into six bytes (for example a control character).
    if (raw.length > MAX_DRAFT_LENGTH * 6 + 100) return { text: '', persisted: false };
    const value = JSON.parse(raw);
    if (
      value?.version !== 1 ||
      typeof value.text !== 'string' ||
      value.text.length > MAX_DRAFT_LENGTH
    ) {
      return { text: '', persisted: false };
    }
    return { text: value.text, persisted: true };
  } catch {
    return { text: '', persisted: false };
  }
}

export function writeDraft(storage, key, text) {
  if (!storage || typeof text !== 'string' || text.length > MAX_DRAFT_LENGTH) return false;
  try {
    if (!text) {
      storage.removeItem(key);
      return true;
    }
    // Never evict another answer to make space. Keep this answer in memory instead.
    const payload = JSON.stringify({ version: 1, text });
    let size = payload.length;
    for (let index = 0; index < storage.length; index++) {
      const other = storage.key(index);
      if (other?.startsWith(PREFIX) && other !== key) size += (storage.getItem(other) || '').length;
    }
    if (size > MAX_TOTAL_LENGTH) return false;
    storage.setItem(key, payload);
    return true;
  } catch {
    return false;
  }
}
