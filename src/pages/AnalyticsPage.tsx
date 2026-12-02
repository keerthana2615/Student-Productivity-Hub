import { DonutChart } from '../components/DonutChart';
import { WeeklyChart } from '../components/WeeklyChart';
import {
  buildWeeklyProductivityData,
  formatDuration,
} from '../utils/dateUtils';
import type { Assignment, StudySession, Task } from '../utils/types';

interface AnalyticsPageProps {
  tasks: Task[];
  assignments: Assignment[];
  studySessions: StudySession[];
}

export function AnalyticsPage({
  tasks,
  assignments,
  studySessions,
}: AnalyticsPageProps) {
  const totalTasks = tasks.length;
  const completedTasks = tasks.filter((t) => t.completed).length;
  const pendingTasks = totalTasks - completedTasks;
  const taskCompletionPct =
    totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0;

  const submittedAssignments = assignments.filter(
    (a) => a.status === 'Submitted'
  ).length;
  const assignmentCompletionPct =
    assignments.length > 0
      ? Math.round((submittedAssignments / assignments.length) * 100)
      : 0;

  const weeklyData = buildWeeklyProductivityData(tasks, studySessions);
  const weeklyStudyMinutes = weeklyData.reduce(
    (sum, item) => sum + item.studyMinutes,
    0
  );
  const completedSessionsCount = studySessions.filter((s) => s.completed).length;

  // Priority breakdown
  const highPriority = tasks.filter((t) => t.priority === 'High');
  const mediumPriority = tasks.filter((t) => t.priority === 'Medium');
  const lowPriority = tasks.filter((t) => t.priority === 'Low');

  // Subject study distribution
  const subjectMinutesMap = new Map<string, number>();
  studySessions
    .filter((s) => s.completed)
    .forEach((s) => {
      subjectMinutesMap.set(
        s.subject,
        (subjectMinutesMap.get(s.subject) || 0) + s.durationMinutes
      );
    });

  const subjectBreakdown = Array.from(subjectMinutesMap.entries()).sort(
    (a, b) => b[1] - a[1]
  );
  const maxSubjectMinutes =
    subjectBreakdown.length > 0 ? subjectBreakdown[0][1] : 60;

  return (
    <div className="space-y-6">
      {/* Top KPI Grid */}
      <section className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5">
          <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
            Completed Tasks
          </p>
          <p className="mt-2 font-mono text-3xl font-bold tabular-nums text-emerald-600 dark:text-emerald-400">
            {completedTasks}
          </p>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            Out of {totalTasks} total tasks
          </p>
        </div>

        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5">
          <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
            Pending Tasks
          </p>
          <p className="mt-2 font-mono text-3xl font-bold tabular-nums text-amber-600 dark:text-amber-400">
            {pendingTasks}
          </p>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            Remaining in queue
          </p>
        </div>

        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5">
          <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
            Weekly Study Time
          </p>
          <p className="mt-2 font-mono text-3xl font-bold tabular-nums text-indigo-600 dark:text-indigo-400">
            {formatDuration(weeklyStudyMinutes)}
          </p>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            Across {completedSessionsCount} completed sessions
          </p>
        </div>

        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5">
          <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
            Assignments Submitted
          </p>
          <p className="mt-2 font-mono text-3xl font-bold tabular-nums text-violet-600 dark:text-violet-400">
            {submittedAssignments}/{assignments.length}
          </p>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            {assignmentCompletionPct}% submission rate
          </p>
        </div>
      </section>

      {/* Weekly Chart + Completion Donut */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        <div className="xl:col-span-2">
          <WeeklyChart data={weeklyData} />
        </div>

        <section className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 flex flex-col justify-between">
          <div>
            <h2 className="font-display text-base font-semibold text-slate-900 dark:text-slate-100">
              Task Completion Rate
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              Overall proportion of completed tasks
            </p>
          </div>

          <div className="py-6">
            <DonutChart
              percentage={taskCompletionPct}
              label="Completed"
              sublabel={`${completedTasks} completed · ${pendingTasks} pending`}
            />
          </div>

          <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs text-slate-600 dark:text-slate-400">
            <span>Assignments Submitted</span>
            <span className="font-mono font-semibold tabular-nums text-slate-900 dark:text-slate-100">
              {assignmentCompletionPct}%
            </span>
          </div>
        </section>
      </div>

      {/* Priority Distribution & Subject Study Breakdown */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <section className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6">
          <h2 className="font-display text-base font-semibold text-slate-900 dark:text-slate-100">
            Tasks by Priority Level
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            Completion breakdown across High, Medium, and Low urgency
          </p>

          <div className="mt-6 space-y-5">
            {[
              {
                label: 'High Priority',
                items: highPriority,
                barClass: 'bg-red-500',
              },
              {
                label: 'Medium Priority',
                items: mediumPriority,
                barClass: 'bg-amber-500',
              },
              {
                label: 'Low Priority',
                items: lowPriority,
                barClass: 'bg-blue-500',
              },
            ].map((group) => {
              const total = group.items.length;
              const done = group.items.filter((t) => t.completed).length;
              const pct = total > 0 ? Math.round((done / total) * 100) : 0;

              return (
                <div key={group.label}>
                  <div className="flex items-center justify-between text-sm mb-1.5">
                    <span className="font-medium text-slate-800 dark:text-slate-200">
                      {group.label}
                    </span>
                    <span className="font-mono text-xs tabular-nums text-slate-500 dark:text-slate-400">
                      {done}/{total} done ({pct}%)
                    </span>
                  </div>
                  <div className="h-2.5 w-full rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                    <div
                      style={{ width: `${pct}%` }}
                      className={`h-full rounded-full ${group.barClass} transition-all duration-300`}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        <section className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6">
          <h2 className="font-display text-base font-semibold text-slate-900 dark:text-slate-100">
            Study Time by Subject
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            Completed study session hours grouped by course
          </p>

          {subjectBreakdown.length === 0 ? (
            <div className="py-10 text-center text-sm text-slate-500 dark:text-slate-400">
              Complete a study session in the Study Planner to see subject metrics.
            </div>
          ) : (
            <div className="mt-6 space-y-4">
              {subjectBreakdown.map(([subj, mins]) => {
                const widthPct = Math.max(
                  8,
                  Math.round((mins / maxSubjectMinutes) * 100)
                );
                return (
                  <div key={subj}>
                    <div className="flex items-center justify-between text-sm mb-1.5">
                      <span className="font-medium text-slate-800 dark:text-slate-200 truncate pr-4">
                        {subj}
                      </span>
                      <span className="font-mono text-xs tabular-nums text-indigo-600 dark:text-indigo-400 shrink-0">
                        {formatDuration(mins)}
                      </span>
                    </div>
                    <div className="h-2.5 w-full rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                      <div
                        style={{ width: `${widthPct}%` }}
                        className="h-full rounded-full bg-indigo-600 dark:bg-indigo-500 transition-all duration-300"
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
