import { useEffect, useState } from 'react';
import { loadGuide, loadTask } from './guideContent';

export function useThinkingContent(kind, id) {
  const key = `${kind}:${id}`;
  const [reply, setReply] = useState({ key: null, status: 'loading' });
  const [retry, setRetry] = useState(0);

  useEffect(() => {
    let active = true;
    const load = kind === 'task' ? loadTask : loadGuide;
    load(id).then((result) => {
      if (active) setReply({ key, ...result });
    }).catch(() => {
      if (active) setReply({ key, status: 'error' });
    });
    return () => { active = false; };
  }, [kind, id, key, retry]);

  function reload() {
    setReply({ key, status: 'loading' });
    setRetry((value) => value + 1);
  }

  // Never show the previous task's answer while a new route is loading.
  return { ...(reply.key === key ? reply : { status: 'loading' }), reload };
}
