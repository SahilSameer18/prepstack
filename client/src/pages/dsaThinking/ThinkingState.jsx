import { Link } from 'react-router-dom';
import PageLoader from '../../components/ui/PageLoader';
import { PageErrorState } from '../../components/ui/ErrorComponents';

export default function ThinkingState({ status, onRetry }) {
  if (status === 'loading') return <PageLoader message="Opening the practice material…" />;
  if (status === 'error') return <PageErrorState title="This material could not load" message="Your progress has not changed. Try loading it again." onRetry={onRetry} backTo="/dsa/thinking" backLabel="Browse guides" />;
  return (
    <section className="py-12">
      <h1 className="font-display text-3xl font-bold">Material not found</h1>
      <p className="mt-4 text-muted">This link does not point to an available guide or task.</p>
      <Link to="/dsa/thinking" className="mt-5 inline-flex min-h-11 items-center font-semibold text-brand">Browse guides →</Link>
    </section>
  );
}
