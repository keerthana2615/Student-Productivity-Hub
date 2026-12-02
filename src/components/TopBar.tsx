import { Menu, Plus } from 'lucide-react';
import type { NavPage } from '../utils/types';

interface TopBarProps {
  activePage: NavPage;
  onOpenMobileNav: () => void;
  onQuickAddTask: () => void;
}

const PAGE_LABELS: Record<NavPage, string> = {
  dashboard: 'Overview',
  tasks: 'Task Management',
  assignments: 'Assignment Tracker',
  planner: 'Study Planner',
  notes: 'Subject Notes',
  analytics: 'Productivity Analytics',
  settings: 'Settings',
};

export function TopBar({
  activePage,
  onOpenMobileNav,
  onQuickAddTask,
}: TopBarProps) {
  return (
    <header className="sticky top-0 z-30 h-16 border-b border-slate-200 dark:border-slate-800 bg-white/95 dark:bg-slate-900/95 backdrop-blur-sm px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
      <div className="flex items-center gap-3 min-w-0">
        <button
          type="button"
          onClick={onOpenMobileNav}
          aria-label="Open navigation menu"
          className="lg:hidden flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
        >
          <Menu className="h-5 w-5" />
        </button>

        <div className="flex items-center gap-2 text-sm min-w-0">
          <span className="hidden sm:inline text-slate-400 dark:text-slate-500 whitespace-nowrap">
            Workspace
          </span>
          <span className="hidden sm:inline text-slate-300 dark:text-slate-700" aria-hidden="true">
            /
          </span>
          <h1 className="font-display text-base sm:text-lg font-semibold text-slate-900 dark:text-slate-100 truncate">
            {PAGE_LABELS[activePage]}
          </h1>
        </div>
      </div>

      <div className="flex items-center shrink-0">
        <button
          type="button"
          onClick={onQuickAddTask}
          className="inline-flex items-center gap-2 rounded-lg bg-indigo-600 hover:bg-indigo-700 active:bg-indigo-800 px-4 py-2 text-sm font-medium text-white transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-slate-900"
        >
          <Plus className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>New Task</span>
        </button>
      </div>
    </header>
  );
}
