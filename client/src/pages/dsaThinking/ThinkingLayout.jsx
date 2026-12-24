import { Outlet } from 'react-router-dom';

export default function ThinkingLayout() {
  return (
    <div className="mx-auto min-w-0 max-w-6xl py-8 sm:py-12">
      <p className="mb-8 border-l-2 border-brand pl-3 text-sm leading-relaxed text-muted">
        Development preview · Answers are not saved. Help history stays while you browse this preview. Saved progress never changes here.
      </p>
      <Outlet />
    </div>
  );
}
