import type { StudySession, Task } from './types';

export function toLocalDateString(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function addDays(baseDate: Date, offsetDays: number): string {
  const copy = new Date(baseDate);
  copy.setDate(copy.getDate() + offsetDays);
  return toLocalDateString(copy);
}

export function getTodayString(): string {
  return toLocalDateString(new Date());
}

export function formatReadableDate(dateStr: string): string {
  if (!dateStr) return 'No date';
  const [year, month, day] = dateStr.split('-').map(Number);
  if (!year || !month || !day) return dateStr;
  const date = new Date(year, month - 1, day);
  return date.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}

export function formatShortWeekday(dateStr: string): string {
  const [year, month, day] = dateStr.split('-').map(Number);
  if (!year || !month || !day) return dateStr;
  const date = new Date(year, month - 1, day);
  return date.toLocaleDateString('en-US', { weekday: 'short' });
}

export function getDaysUntil(dateStr: string): number {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const [year, month, day] = dateStr.split('-').map(Number);
  if (!year || !month || !day) return 0;
  const target = new Date(year, month - 1, day);
  target.setHours(0, 0, 0, 0);
  const diffMs = target.getTime() - today.getTime();
  return Math.round(diffMs / (1000 * 60 * 60 * 24));
}

export function formatDuration(minutes: number): string {
  if (minutes < 60) return `${minutes}m`;
  const hrs = Math.floor(minutes / 60);
  const mins = minutes % 60;
  return mins === 0 ? `${hrs}h` : `${hrs}h ${mins}m`;
}

export function formatTime12h(time24: string): string {
  if (!time24 || !time24.includes(':')) return time24;
  const [hStr, mStr] = time24.split(':');
  const h = Number(hStr);
  const m = Number(mStr);
  if (Number.isNaN(h) || Number.isNaN(m)) return time24;
  const suffix = h >= 12 ? 'PM' : 'AM';
  const hour12 = h % 12 === 0 ? 12 : h % 12;
  return `${hour12}:${String(m).padStart(2, '0')} ${suffix}`;
}

export interface DailyProductivityPoint {
  date: string;
  label: string;
  completedTasks: number;
  studyMinutes: number;
}

export function buildWeeklyProductivityData(
  tasks: Task[],
  sessions: StudySession[]
): DailyProductivityPoint[] {
  const today = new Date();
  const points: DailyProductivityPoint[] = [];

  for (let i = 6; i >= 0; i--) {
    const dateStr = addDays(today, -i);
    const label = formatShortWeekday(dateStr);

    const completedTasks = tasks.filter((task) => {
      if (!task.completed) return false;
      const compDate = task.completedAt
        ? task.completedAt.slice(0, 10)
        : task.deadline;
      return compDate === dateStr;
    }).length;

    const studyMinutes = sessions
      .filter((session) => session.completed && session.date === dateStr)
      .reduce((acc, s) => acc + s.durationMinutes, 0);

    points.push({
      date: dateStr,
      label,
      completedTasks,
      studyMinutes,
    });
  }

  return points;
}
