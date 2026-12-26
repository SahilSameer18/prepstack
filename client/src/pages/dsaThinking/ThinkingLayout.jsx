import { Outlet } from 'react-router-dom';

export default function ThinkingLayout() {
  return (
    <div className="mx-auto min-w-0 max-w-6xl py-5 sm:py-7">
      <p className="mx-auto mb-5 max-w-4xl text-xs leading-relaxed text-muted">
        <span className="mr-2 inline-block rounded border border-ink/20 px-1.5 py-0.5">Preview</span>
        Answers are not saved. Your saved progress stays unchanged.
      </p>
      <Outlet />
    </div>
  );
}
