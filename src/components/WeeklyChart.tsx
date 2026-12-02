import { useState } from 'react';
import { formatDuration, formatReadableDate, type DailyProductivityPoint } from '../utils/dateUtils';

interface WeeklyChartProps {
  data: DailyProductivityPoint[];
}

export function WeeklyChart({ data }: WeeklyChartProps) {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [metric, setMetric] = useState<'study' | 'tasks'>('study');

  const maxStudy = Math.max(60, ...data.map((d) => d.studyMinutes));
  const maxTasks = Math.max(3, ...data.map((d) => d.completedTasks));

  return (
    <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6">
      <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
        <div>
          <h2 className="font-display text-base font-semibold text-slate-900 dark:text-slate-100">
            Weekly Productivity
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            Past 7 days activity across study blocks and task completions
          </p>
        </div>

        <div className="flex items-center gap-1 rounded-lg bg-slate-100 dark:bg-slate-800 p-1">
          <button
            type="button"
            onClick={() => setMetric('study')}
            className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
              metric === 'study'
                ? 'bg-white dark:bg-slate-700 text-slate-900 dark:text-slate-100 shadow-xs'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
            }`}
          >
            Study Time
          </button>
          <button
            type="button"
            onClick={() => setMetric('tasks')}
            className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
              metric === 'tasks'
                ? 'bg-white dark:bg-slate-700 text-slate-900 dark:text-slate-100 shadow-xs'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
            }`}
          >
            Completed Tasks
          </button>
        </div>
      </div>

      <div className="relative h-56 flex items-end gap-2 sm:gap-4 pt-8 pb-2">
        {data.map((point, index) => {
          const rawValue =
            metric === 'study' ? point.studyMinutes : point.completedTasks;
          const maxVal = metric === 'study' ? maxStudy : maxTasks;
          const heightPercent = Math.max(
            rawValue > 0 ? 12 : 4,
            Math.round((rawValue / maxVal) * 100)
          );
          const isHovered = hoveredIndex === index;

          return (
            <div
              key={point.date}
              onMouseEnter={() => setHoveredIndex(index)}
              onMouseLeave={() => setHoveredIndex(null)}
              className="relative flex-1 flex flex-col items-center h-full justify-end group"
            >
              {isHovered && (
                <div className="absolute -top-2 z-10 -translate-y-full whitespace-nowrap rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-900 dark:bg-slate-800 px-2.5 py-1.5 text-xs text-white shadow-md pointer-events-none">
                  <div className="font-medium">{formatReadableDate(point.date)}</div>
                  <div className="font-mono tabular-nums text-indigo-200 mt-0.5">
                    {metric === 'study'
                      ? `${formatDuration(point.studyMinutes)} studied`
                      : `${point.completedTasks} task${point.completedTasks === 1 ? '' : 's'} done`}
                  </div>
                </div>
              )}

              <div className="w-full flex items-end justify-center h-40">
                <div
                  style={{ height: `${heightPercent}%` }}
                  className={`w-full max-w-10 rounded-t-lg transition-all duration-200 ${
                    rawValue === 0
                      ? 'bg-slate-100 dark:bg-slate-800'
                      : metric === 'study'
                        ? isHovered
                          ? 'bg-indigo-500'
                          : 'bg-indigo-600 dark:bg-indigo-500'
                        : isHovered
                          ? 'bg-violet-500'
                          : 'bg-violet-600 dark:bg-violet-500'
                  }`}
                />
              </div>

              <div className="mt-2.5 flex flex-col items-center">
                <span className="text-xs font-medium text-slate-600 dark:text-slate-400">
                  {point.label}
                </span>
                <span className="font-mono text-[11px] tabular-nums text-slate-400 dark:text-slate-500">
                  {metric === 'study'
                    ? point.studyMinutes > 0
                      ? formatDuration(point.studyMinutes)
                      : '0m'
                    : point.completedTasks}
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
