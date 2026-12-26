import { Outlet } from 'react-router-dom';

export default function ThinkingLayout() {
  return (
    <div className="mx-auto min-w-0 max-w-6xl py-5 sm:py-7">
      <p className="mx-auto mb-5 max-w-4xl text-xs leading-relaxed text-muted">
        Answers are not saved. Your saved progress stays unchanged.
      </p>
      <Outlet />
    </div>
  );
}
