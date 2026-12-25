import { ArrowLeft, ArrowRight } from '@phosphor-icons/react';
import { Link } from 'react-router-dom';
import preview from '../../data/roadmapPreview.json';

function PathList({ paths }) {
  return (
    <ul className="divide-y divide-ink/10 border-y border-ink/15">
      {paths.map(path => (
        <li key={path.slug}>
          <Link to={`/roadmaps/preview/${path.slug}`} className="group flex min-h-20 items-center justify-between gap-5 rounded-lg py-5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand">
            <span className="min-w-0">
              <span className="block font-display text-xl font-semibold text-fg">{path.title}</span>
              <span className="mt-1 block max-w-3xl text-sm leading-relaxed text-fg-3 sm:text-base">{path.goal}</span>
              <span className="mt-2 block text-sm text-muted">{path.milestones.length} milestones · {path.candidate ? 'Candidate path' : 'Existing path, new topic structure'}</span>
            </span>
            <ArrowRight aria-hidden="true" className="shrink-0 text-brand transition-transform group-hover:translate-x-1 motion-reduce:transition-none" />
          </Link>
        </li>
      ))}
    </ul>
  );
}

export default function RoadmapPreviewIndex() {
  return (
    <div className="mx-auto max-w-6xl px-4 pb-16 sm:px-6">
      <Link to="/roadmaps" className="mb-6 inline-flex min-h-11 items-center gap-2 text-sm text-muted"><ArrowLeft aria-hidden="true" /> Back to roadmaps</Link>
      <p className="mb-3 font-medium text-brand">Curriculum preview</p>
      <h1 className="font-display text-4xl font-bold tracking-tight text-fg sm:text-5xl">See what comes next.</h1>
      <p className="mt-4 max-w-2xl text-base leading-relaxed text-fg-3 sm:text-lg">Explore clearer topics, what to know first and optional depth. These drafts are being reviewed. Opening a topic does not change your study plan or progress.</p>
      <section className="mt-10" aria-labelledby="existing-preview-title">
        <h2 id="existing-preview-title" className="mb-5 font-display text-2xl font-semibold text-fg">Existing paths</h2>
        <PathList paths={preview.paths.filter(path => !path.candidate)} />
      </section>
      <section className="mt-12" aria-labelledby="candidate-preview-title">
        <h2 id="candidate-preview-title" className="mb-3 font-display text-2xl font-semibold text-fg">New directions under review</h2>
        <p className="mb-5 max-w-2xl text-sm leading-relaxed text-muted">These candidate paths are not available as new study-plan goals. Some build on knowledge from existing paths.</p>
        <PathList paths={preview.paths.filter(path => path.candidate)} />
      </section>
    </div>
  );
}
