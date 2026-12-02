import {
  AlertCircle,
  ArrowRight,
  CalendarClock,
  CheckCircle2,
  Clock,
} from 'lucide-react';
import { WeeklyChart } from '../components/WeeklyChart';
import {
  buildWeeklyProductivityData,
  formatDuration,
  formatReadableDate,
  formatTime12h,
  getDaysUntil,
  getTodayString,
} from '../utils/dateUtils';
import type {
  Assignment,
  NavPage,
  StudySession,
  Task,
  UserPreferences,
} from '../utils/types';

interface DashboardPageProps {
  preferences: UserPreferences;
  tasks: Task[];
  assignments: Assignment[];
  studySessions: StudySession[];
  onNavigate: (page: NavPage) => void;
  onToggleTask: (id: string) => void;
  onToggleSession: (id: string) => void;
}

export function DashboardPage({
  preferences,
  tasks,
  assignments,
  studySessions,
  onNavigate,
  onToggleTask,
  onToggleSession,
}: DashboardPageProps) {
  const todayStr = getTodayString();
  const totalTasks = tasks.length;
  const completedTasks = tasks.filter((t) => t.completed).length;
  const pendingAssignments = assignments.filter(
    (a) => a.status !== 'Submitted'
  ).length;

  const taskCompletionRate =
    totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0;

  const weeklyData = buildWeeklyProductivityData(tasks, studySessions);
  const weeklyStudyMinutes = weeklyData.reduce(
    (sum, d) => sum + d.studyMinutes,
    0
  );

  const upcomingDeadlines = [
    ...tasks
      .filter((t) => !t.completed)
      .map((t) => ({
        id: t.id,
        kind: 'Task' as const,
        title: t.title,
        subtitle: `${t.priority} priority`,
        date: t.deadline,
        daysLeft: getDaysUntil(t.deadline),
      })),
    ...assignments
      .filter((a) => a.status !== 'Submitted')
      .map((a) => ({
        id: a.id,
        kind: 'Assignment' as const,
        title: a.title,
        subtitle: a.subject,
        date: a.submissionDate,
        daysLeft: getDaysUntil(a.submissionDate),
      })),
  ]
    .sort((a, b) => a.date.localeCompare(b.date))
    .slice(0, 5);

  const todaysSessions = studySessions
    .filter((s) => s.date === todayStr)
    .sort((a, b) => a.startTime.localeCompare(b.startTime));

  const todayFormatted = new Date().toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
  });

  return (
    <div className="space-y-6">
      {/* Welcome Banner */}
      <section className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <p className="text-xs font-medium text-indigo-600 dark:text-indigo-400">
            {todayFormatted}
          </p>
          <h2 className="mt-1 font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100 text-balance">
            Welcome back, {preferences.profileName || 'Student'}
          </h2>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
            {preferences.major} · {preferences.semester} — You have{' '}
            <span className="font-mono font-semibold tabular-nums text-slate-900 dark:text-slate-100">
              {totalTasks - completedTasks}
            </span>{' '}
            open tasks and{' '}
            <span className="font-mono font-semibold tabular-nums text-slate-900 dark:text-slate-100">
              {pendingAssignments}
            </span>{' '}
            pending assignments.
          </p>
        </div>

        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => onNavigate('planner')}
            className="inline-flex items-center gap-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 px-4 py-2 text-sm font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors whitespace-nowrap shrink-0"
          >
            <CalendarClock className="h-4 w-4 text-indigo-600 dark:text-indigo-400" />
            <span>Study Planner</span>
          </button>
          <button
            type="button"
            onClick={() => onNavigate('analytics')}
            className="inline-flex items-center gap-2 rounded-lg bg-slate-900 dark:bg-indigo-600 hover:bg-slate-800 dark:hover:bg-indigo-700 px-4 py-2 text-sm font-medium text-white transition-colors whitespace-nowrap shrink-0"
          >
            <span>View Analytics</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </section>

      {/* 4-Column KPI Strip */}
      <section
        aria-label="Key productivity statistics"
        className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4"
      >
        <button
          type="button"
          onClick={() => onNavigate('tasks')}
          className="text-left rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 hover:border-indigo-300 dark:hover:border-indigo-700 transition-colors"
        >
          <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
            Total Tasks
          </p>
          <p className="mt-2 font-mono text-3xl font-bold tabular-nums text-slate-900 dark:text-slate-100">
            {totalTasks}
          </p>
          <p className="mt-1.5 text-xs text-slate-500 dark:text-slate-400">
            {totalTasks - completedTasks} active in queue
          </p>
        </button>

        <button
          type="button"
          onClick={() => onNavigate('tasks')}
          className="text-left rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 hover:border-indigo-300 dark:hover:border-indigo-700 transition-colors"
        >
          <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
            Completed Tasks
          </p>
          <p className="mt-2 font-mono text-3xl font-bold tabular-nums text-indigo-600 dark:text-indigo-400">
            {completedTasks}
          </p>
          <p className="mt-1.5 text-xs text-emerald-700 dark:text-emerald-400">
            {taskCompletionRate}% completion rate
          </p>
        </button>

        <button
          type="button"
          onClick={() => onNavigate('assignments')}
          className="text-left rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 hover:border-indigo-300 dark:hover:border-indigo-700 transition-colors"
        >
          <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
            Pending Assignments
          </p>
          <p className="mt-2 font-mono text-3xl font-bold tabular-nums text-violet-600 dark:text-violet-400">
            {pendingAssignments}
          </p>
          <p className="mt-1.5 text-xs text-slate-500 dark:text-slate-400">
            {assignments.length - pendingAssignments} submitted
          </p>
        </button>

        <button
          type="button"
          onClick={() => onNavigate('analytics')}
          className="text-left rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 hover:border-indigo-300 dark:hover:border-indigo-700 transition-colors"
        >
          <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
            7-Day Study Focus
          </p>
          <p className="mt-2 font-mono text-3xl font-bold tabular-nums text-blue-600 dark:text-blue-400">
            {formatDuration(weeklyStudyMinutes)}
          </p>
          <p className="mt-1.5 text-xs text-slate-500 dark:text-slate-400">
            Completed study sessions
          </p>
        </button>
      </section>

      {/* Main Content Split: Chart + Deadlines */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        <div className="xl:col-span-2">
          <WeeklyChart data={weeklyData} />
        </div>

        {/* Upcoming Deadlines */}
        <section className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 flex flex-col">
          <div className="flex items-center justify-between gap-2 mb-4">
            <h2 className="font-display text-base font-semibold text-slate-900 dark:text-slate-100">
              Upcoming Deadlines
            </h2>
            <button
              type="button"
              onClick={() => onNavigate('assignments')}
              className="text-xs font-medium text-indigo-600 dark:text-indigo-400 hover:underline whitespace-nowrap"
            >
              View all
            </button>
          </div>

          {upcomingDeadlines.length === 0 ? (
            <div className="flex-1 flex flex-col items-center justify-center py-8 text-center">
              <CheckCircle2 className="h-8 w-8 text-emerald-500 mb-2" />
              <p className="text-sm font-medium text-slate-700 dark:text-slate-300">
                All caught up
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                No pending deadlines on your schedule.
              </p>
            </div>
          ) : (
            <ul className="divide-y divide-slate-100 dark:divide-slate-800">
              {upcomingDeadlines.map((item) => {
                const isOverdue = item.daysLeft < 0;
                const isUrgent = item.daysLeft >= 0 && item.daysLeft <= 2;

                return (
                  <li
                    key={`${item.kind}-${item.id}`}
                    className="py-3 first:pt-0 last:pb-0 flex items-start justify-between gap-3"
                  >
                    <div className="min-w-0">
                      <p className="truncate text-sm font-medium text-slate-900 dark:text-slate-100">
                        {item.title}
                      </p>
                      <div className="mt-0.5 flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400">
                        <span>{item.kind}</span>
                        <span aria-hidden="true">·</span>
                        <span className="truncate">{item.subtitle}</span>
                      </div>
                    </div>

                    <div className="shrink-0 text-right">
                      <span className="block font-mono text-xs tabular-nums text-slate-700 dark:text-slate-300">
                        {formatReadableDate(item.date)}
                      </span>
                      <span
                        className={`inline-flex items-center gap-1 text-xs font-medium mt-0.5 ${
                          isOverdue
                            ? 'text-red-600 dark:text-red-400'
                            : isUrgent
                              ? 'text-amber-600 dark:text-amber-400'
                              : 'text-slate-500 dark:text-slate-400'
                        }`}
                      >
                        {(isOverdue || isUrgent) && (
                          <AlertCircle className="h-3 w-3 shrink-0" aria-hidden="true" />
                        )}
                        {isOverdue
                          ? `${Math.abs(item.daysLeft)}d overdue`
                          : item.daysLeft === 0
                            ? 'Due today'
                            : item.daysLeft === 1
                              ? 'Due tomorrow'
                              : `${item.daysLeft}d left`}
                      </span>
                    </div>
                  </li>
                );
              })}
            </ul>
          )}
        </section>
      </div>

      {/* Bottom Split: Today's Study Schedule & Quick Task Checklist */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <section className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6">
          <div className="flex items-center justify-between gap-2 mb-4">
            <div>
              <h2 className="font-display text-base font-semibold text-slate-900 dark:text-slate-100">
                Today&apos;s Study Sessions
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                {todaysSessions.length} block{todaysSessions.length === 1 ? '' : 's'} scheduled for today
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('planner')}
              className="text-xs font-medium text-indigo-600 dark:text-indigo-400 hover:underline whitespace-nowrap"
            >
              Manage schedule
            </button>
          </div>

          {todaysSessions.length === 0 ? (
            <div className="py-6 text-center">
              <p className="text-sm text-slate-600 dark:text-slate-400">
                No study sessions planned for today.
              </p>
              <button
                type="button"
                onClick={() => onNavigate('planner')}
                className="mt-3 inline-flex items-center gap-1.5 rounded-lg border border-slate-200 dark:border-slate-700 px-3.5 py-1.5 text-xs font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800"
              >
                Schedule a session
              </button>
            </div>
          ) : (
            <ul className="divide-y divide-slate-100 dark:divide-slate-800">
              {todaysSessions.map((session) => (
                <li
                  key={session.id}
                  className="py-3 first:pt-0 last:pb-0 flex items-center justify-between gap-4"
                >
                  <label className="flex items-start gap-3 cursor-pointer min-w-0 flex-1">
                    <input
                      type="checkbox"
                      checked={session.completed}
                      onChange={() => onToggleSession(session.id)}
                      className="mt-1 h-4 w-4 rounded border-slate-300 text-indigo-600 focus:ring-indigo-500"
                    />
                    <div className="min-w-0">
                      <p
                        className={`text-sm font-medium truncate ${
                          session.completed
                            ? 'line-through text-slate-400 dark:text-slate-500'
                            : 'text-slate-900 dark:text-slate-100'
                        }`}
                      >
                        {session.topic}
                      </p>
                      <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                        {session.subject} · {formatTime12h(session.startTime)}
                      </p>
                    </div>
                  </label>
                  <span className="inline-flex items-center gap-1 font-mono text-xs tabular-nums text-slate-600 dark:text-slate-300 shrink-0">
                    <Clock className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
                    {formatDuration(session.durationMinutes)}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </section>

        <section className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6">
          <div className="flex items-center justify-between gap-2 mb-4">
            <div>
              <h2 className="font-display text-base font-semibold text-slate-900 dark:text-slate-100">
                Priority Task Checklist
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                Mark active tasks done directly from your overview
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('tasks')}
              className="text-xs font-medium text-indigo-600 dark:text-indigo-400 hover:underline whitespace-nowrap"
            >
              All tasks
            </button>
          </div>

          {tasks.length === 0 ? (
            <div className="py-6 text-center">
              <p className="text-sm text-slate-600 dark:text-slate-400">
                No tasks added yet.
              </p>
            </div>
          ) : (
            <ul className="divide-y divide-slate-100 dark:divide-slate-800">
              {tasks.slice(0, 4).map((task) => (
                <li
                  key={task.id}
                  className="py-3 first:pt-0 last:pb-0 flex items-center justify-between gap-4"
                >
                  <label className="flex items-start gap-3 cursor-pointer min-w-0 flex-1">
                    <input
                      type="checkbox"
                      checked={task.completed}
                      onChange={() => onToggleTask(task.id)}
                      className="mt-1 h-4 w-4 rounded border-slate-300 text-indigo-600 focus:ring-indigo-500"
                    />
                    <div className="min-w-0">
                      <p
                        className={`text-sm font-medium truncate ${
                          task.completed
                            ? 'line-through text-slate-400 dark:text-slate-500'
                            : 'text-slate-900 dark:text-slate-100'
                        }`}
                      >
                        {task.title}
                      </p>
                      <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                        {task.priority} priority · Due {formatReadableDate(task.deadline)}
                      </p>
                    </div>
                  </label>
                  <span
                    className={`text-xs font-medium shrink-0 ${
                      task.completed
                        ? 'text-emerald-600 dark:text-emerald-400'
                        : task.priority === 'High'
                          ? 'text-red-600 dark:text-red-400'
                          : 'text-slate-500 dark:text-slate-400'
                    }`}
                  >
                    {task.completed ? 'Done' : task.priority}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>
    </div>
  );
}
