import '../../components/learning/learning.css';
import { Outlet } from 'react-router-dom';

export default function ThinkingLayout() {
  return (
    <div className="learning-surface dt-module mx-auto min-w-0 max-w-7xl py-2 sm:py-2">
      <Outlet />
    </div>
  );
}
