import { useMemo, useState } from 'react';
import { CalendarClock, CheckCircle2, Clock, Plus, Trash2 } from 'lucide-react';
import {
  formatDuration,
  formatReadableDate,
  formatTime12h,
  getTodayString,
} from '../utils/dateUtils';
import type { StudySession } from '../utils/types';

interface StudyPlannerPageProps {
  sessions: StudySession[];
  onAddSession: (data: Omit<StudySession, 'id' | 'createdAt' | 'completed'>) => void;
  onToggleSession: (id: string) => void;
  onDeleteSession: (session: StudySession) => void;
}

export function StudyPlannerPage({
  sessions,
  onAddSession,
  onToggleSession,
  onDeleteSession,
}: StudyPlannerPageProps) {
  const [subject, setSubject] = useState('');
  const [topic, setTopic] = useState('');
  const [date, setDate] = useState(getTodayString());
  const [startTime, setStartTime] = useState('09:00');
  const [durationMinutes, setDurationMinutes] = useState('60');
  const [error, setError] = useState('');
  const [dateFilter, setDateFilter] = useState<'today' | 'upcoming' | 'all'>('all');

  const todayStr = getTodayString();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!subject.trim()) {
      setError('Please enter a subject.');
      return;
    }
    if (!topic.trim()) {
      setError('Please enter a study topic.');
      return;
    }
    const mins = Number(durationMinutes);
    if (Number.isNaN(mins) || mins < 10 || mins > 480) {
      setError('Duration must be between 10 and 480 minutes.');
      return;
    }
    if (!date || !startTime) {
      setError('Please specify both date and start time.');
      return;
    }

    onAddSession({
      subject: subject.trim(),
      topic: topic.trim(),
      date,
      startTime,
      durationMinutes: mins,
    });

    setSubject('');
    setTopic('');
    setDurationMinutes('60');
    setError('');
  };

  const filteredSessions = useMemo(() => {
    return sessions
      .filter((s) => {
        if (dateFilter === 'today') return s.date === todayStr;
        if (dateFilter === 'upcoming') return s.date >= todayStr;
        return true;
      })
      .sort((a, b) => {
        const dateCompare = b.date.localeCompare(a.date);
        if (dateCompare !== 0) return dateCompare;
        return a.startTime.localeCompare(b.startTime);
      });
  }, [sessions, dateFilter, todayStr]);

  const totalPlannedMinutes = sessions.reduce(
    (sum, s) => sum + s.durationMinutes,
    0
  );
  const completedMinutes = sessions
    .filter((s) => s.completed)
    .reduce((sum, s) => sum + s.durationMinutes, 0);

  return (
    <div className="space-y-6">
      {/* Summary Strip */}
      <section className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5">
          <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
            Planned Sessions
          </p>
          <p className="mt-2 font-mono text-2xl font-bold tabular-nums text-slate-900 dark:text-slate-100">
            {sessions.length}
          </p>
        </div>

        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5">
          <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
            Total Scheduled Study
          </p>
          <p className="mt-2 font-mono text-2xl font-bold tabular-nums text-indigo-600 dark:text-indigo-400">
            {formatDuration(totalPlannedMinutes)}
          </p>
        </div>

        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5">
          <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
            Completed Focus Time
          </p>
          <p className="mt-2 font-mono text-2xl font-bold tabular-nums text-emerald-600 dark:text-emerald-400">
            {formatDuration(completedMinutes)}
          </p>
        </div>
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
        {/* Create Study Session Form */}
        <section className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6">
          <h2 className="font-display text-base font-semibold text-slate-900 dark:text-slate-100">
            Schedule Study Session
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Block focused time for coursework and exam prep.
          </p>

          <form onSubmit={handleSubmit} className="mt-5 space-y-4">
            {error && (
              <div
                role="alert"
                className="rounded-lg border border-red-200 dark:border-red-900/60 bg-red-50 dark:bg-red-950/50 px-3 py-2 text-xs text-red-700 dark:text-red-300"
              >
                {error}
              </div>
            )}

            <div>
              <label
                htmlFor="study-subject"
                className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5"
              >
                Subject
              </label>
              <input
                id="study-subject"
                type="text"
                value={subject}
                onChange={(e) => {
                  setSubject(e.target.value);
                  if (error) setError('');
                }}
                placeholder="e.g., Operating Systems"
                className="w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 px-3.5 py-2 text-sm text-slate-900 dark:text-slate-100 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
              />
            </div>

            <div>
              <label
                htmlFor="study-topic"
                className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5"
              >
                Topic / Focus Area
              </label>
              <input
                id="study-topic"
                type="text"
                value={topic}
                onChange={(e) => {
                  setTopic(e.target.value);
                  if (error) setError('');
                }}
                placeholder="e.g., Deadlock Avoidance Algorithms"
                className="w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 px-3.5 py-2 text-sm text-slate-900 dark:text-slate-100 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label
                  htmlFor="study-date"
                  className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5"
                >
                  Date
                </label>
                <input
                  id="study-date"
                  type="date"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  className="w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 px-3 py-2 text-sm font-mono text-slate-900 dark:text-slate-100 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
                />
              </div>

              <div>
                <label
                  htmlFor="study-time"
                  className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5"
                >
                  Start Time
                </label>
                <input
                  id="study-time"
                  type="time"
                  value={startTime}
                  onChange={(e) => setStartTime(e.target.value)}
                  className="w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 px-3 py-2 text-sm font-mono text-slate-900 dark:text-slate-100 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="study-duration"
                className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5"
              >
                Duration (minutes)
              </label>
              <select
                id="study-duration"
                value={durationMinutes}
                onChange={(e) => setDurationMinutes(e.target.value)}
                className="w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 px-3.5 py-2 text-sm font-mono text-slate-900 dark:text-slate-100 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
              >
                <option value="30">30 minutes</option>
                <option value="45">45 minutes</option>
                <option value="60">60 minutes (1 hr)</option>
                <option value="90">90 minutes (1.5 hrs)</option>
                <option value="120">120 minutes (2 hrs)</option>
                <option value="180">180 minutes (3 hrs)</option>
              </select>
            </div>

            <button
              type="submit"
              className="w-full inline-flex items-center justify-center gap-2 rounded-lg bg-indigo-600 hover:bg-indigo-700 px-4 py-2.5 text-sm font-medium text-white transition-colors"
            >
              <Plus className="h-4 w-4" aria-hidden="true" />
              <span>Add to Schedule</span>
            </button>
          </form>
        </section>

        {/* Planned Sessions List */}
        <section className="lg:col-span-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
            <h2 className="font-display text-base font-semibold text-slate-900 dark:text-slate-100">
              Planned Study Sessions
            </h2>

            <div className="flex items-center gap-1 rounded-lg bg-slate-100 dark:bg-slate-800 p-1">
              {(['all', 'today', 'upcoming'] as const).map((tab) => (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setDateFilter(tab)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md capitalize transition-colors whitespace-nowrap shrink-0 ${
                    dateFilter === tab
                      ? 'bg-white dark:bg-slate-700 text-slate-900 dark:text-slate-100 shadow-xs'
                      : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>
          </div>

          {filteredSessions.length === 0 ? (
            <div className="py-12 text-center">
              <CalendarClock className="mx-auto h-9 w-9 text-slate-300 dark:text-slate-600" />
              <h3 className="mt-3 font-display text-base font-semibold text-slate-900 dark:text-slate-100">
                No study sessions in this view
              </h3>
              <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                Use the planner form to schedule a focused study session.
              </p>
            </div>
          ) : (
            <ul className="divide-y divide-slate-100 dark:divide-slate-800">
              {filteredSessions.map((session) => (
                <li
                  key={session.id}
                  className="py-4 first:pt-0 last:pb-0 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                >
                  <label className="flex items-start gap-3.5 cursor-pointer min-w-0 flex-1">
                    <input
                      type="checkbox"
                      checked={session.completed}
                      onChange={() => onToggleSession(session.id)}
                      className="mt-1 h-4.5 w-4.5 rounded border-slate-300 text-indigo-600 focus:ring-indigo-500"
                    />
                    <div className="min-w-0">
                      <p className="text-xs font-medium text-indigo-600 dark:text-indigo-400">
                        {session.subject}
                      </p>
                      <p
                        className={`mt-0.5 text-sm font-semibold ${
                          session.completed
                            ? 'line-through text-slate-400 dark:text-slate-500'
                            : 'text-slate-900 dark:text-slate-100'
                        }`}
                      >
                        {session.topic}
                      </p>
                      <div className="mt-1 flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-slate-400 font-mono tabular-nums">
                        <span>{formatReadableDate(session.date)}</span>
                        <span aria-hidden="true">·</span>
                        <span>{formatTime12h(session.startTime)}</span>
                        <span aria-hidden="true">·</span>
                        <span className="inline-flex items-center gap-1">
                          <Clock className="h-3 w-3" aria-hidden="true" />
                          {formatDuration(session.durationMinutes)}
                        </span>
                      </div>
                    </div>
                  </label>

                  <div className="flex items-center gap-3 shrink-0 self-end sm:self-center">
                    {session.completed && (
                      <span className="inline-flex items-center gap-1 text-xs font-medium text-emerald-600 dark:text-emerald-400">
                        <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                        Completed
                      </span>
                    )}
                    <button
                      type="button"
                      onClick={() => onDeleteSession(session)}
                      aria-label={`Delete study session ${session.topic}`}
                      className="rounded-lg p-1.5 text-red-500 hover:bg-red-50 hover:text-red-700 dark:text-red-400 dark:hover:bg-red-950/40 transition-colors"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>
    </div>
  );
}
