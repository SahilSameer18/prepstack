import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { thinkingService } from '../../api/services/thinkingService';

export default function PracticeNextStep({ owner, activityId }) {
  const [state, setState] = useState({ status: 'loading', recommendations: [] });
  useEffect(() => {
    let current = true;
    thinkingService.recommendations().then(response => {
      if (current) setState({ status: 'ready', recommendations: response.data.recommendations });
    }).catch(() => { if (current) setState({ status: 'error', recommendations: [] }); });
    return () => { current = false; };
  }, [owner, activityId]);
  if (state.status === 'loading') return <p role="status" className="dt-save-note">Looking at your saved checks for a useful next step…</p>;
  if (state.status === 'error') return <p className="dt-save-note">Saved suggestions are unavailable. You can still choose any activity.</p>;
  return state.recommendations.map(item => <section className="dt-next-practice" key={item.activityId}>
    <div><h3>A useful next step</h3><p>{item.reason}</p></div>
    <Link className="dt-secondary" to={item.url}>{item.title} →</Link>
  </section>);
}
