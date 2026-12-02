import { useMemo, useState } from 'react';
import {
  AlertCircle,
  BookOpen,
  CheckCircle2,
  Clock,
  Pencil,
  Plus,
  Trash2,
} from 'lucide-react';
import {
  formatReadableDate,
  getDaysUntil,
  getTodayString,
} from '../utils/dateUtils';
import type { Assignment, AssignmentStatus } from '../utils/types';

interface AssignmentsPageProps {
  assignments: Assignment[];
  onAddAssignment: (data: Omit<Assignment, 'id' | 'createdAt'>) => void;
  onUpdateAssignment: (
    id: string,
    data: Partial<Omit<Assignment, 'id' | 'createdAt'>>
  ) => void;
  onDeleteAssignment: (assignment: Assignment) => void;
}

export function AssignmentsPage({
  assignments,
  onAddAssignment,
  onUpdateAssignment,
  onDeleteAssignment,
}: AssignmentsPageProps) {
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [subject, setSubject] = useState('');
  const [title, setTitle] = useState('');
  const [submissionDate, setSubmissionDate] = useState(getTodayString());
  const [status, setStatus] = useState<AssignmentStatus>('Not Started');
  const [notes, setNotes] = useState('');
  const [formError, setFormError] = useState('');
  const [statusFilter, setStatusFilter] = useState<'All' | AssignmentStatus>('All');

  const resetForm = () => {
    setSubject('');
    setTitle('');
    setSubmissionDate(getTodayString());
    setStatus('Not Started');
    setNotes('');
    setEditingId(null);
    setFormError('');
    setShowForm(false);
  };

  const handleStartEdit = (assignment: Assignment) => {
    setEditingId(assignment.id);
    setSubject(assignment.subject);
    setTitle(assignment.title);
    setSubmissionDate(assignment.submissionDate);
    setStatus(assignment.status);
    setNotes(assignment.notes || '');
    setFormError('');
    setShowForm(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!subject.trim()) {
      setFormError('Please enter a subject name.');
      return;
    }
    if (!title.trim()) {
      setFormError('Please enter an assignment title.');
      return;
    }
    if (!submissionDate) {
      setFormError('Please select a submission date.');
      return;
    }

    const payload = {
      subject: subject.trim(),
      title: title.trim(),
      submissionDate,
      status,
      notes: notes.trim(),
    };

    if (editingId) {
      onUpdateAssignment(editingId, payload);
    } else {
      onAddAssignment(payload);
    }
    resetForm();
  };

  const filteredAssignments = useMemo(() => {
    return assignments
      .filter((a) => (statusFilter === 'All' ? true : a.status === statusFilter))
      .sort((a, b) => a.submissionDate.localeCompare(b.submissionDate));
  }, [assignments, statusFilter]);

  const urgentCount = assignments.filter((a) => {
    if (a.status === 'Submitted') return false;
    return getDaysUntil(a.submissionDate) <= 3;
  }).length;

  return (
    <div className="space-y-6">
      {/* Header */}
      <section className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h2 className="font-display text-lg font-semibold text-slate-900 dark:text-slate-100">
              College Assignment Tracker
            </h2>
            <p className="text-sm text-slate-500 dark:text-slate-400 mt-0.5">
              <span className="font-mono tabular-nums">{assignments.length}</span> total ·{' '}
              <span className="font-mono tabular-nums text-amber-600 dark:text-amber-400 font-medium">
                {urgentCount} due soon or overdue
              </span>
            </p>
          </div>
          <button
            type="button"
            onClick={() => {
              if (showForm) {
                resetForm();
              } else {
                setShowForm(true);
              }
            }}
            className="inline-flex items-center gap-2 rounded-lg bg-indigo-600 hover:bg-indigo-700 px-4 py-2 text-sm font-medium text-white transition-colors whitespace-nowrap shrink-0"
          >
            <Plus className="h-4 w-4" aria-hidden="true" />
            <span>{showForm ? 'Close Form' : 'Add Assignment'}</span>
          </button>
        </div>

        {/* Filter Bar */}
        <div className="mt-5 pt-5 border-t border-slate-100 dark:border-slate-800 flex flex-wrap items-center gap-2">
          <div className="flex flex-wrap items-center gap-1 rounded-lg bg-slate-100 dark:bg-slate-800 p-1">
            {(['All', 'Not Started', 'In Progress', 'Submitted'] as const).map(
              (item) => (
                <button
                  key={item}
                  type="button"
                  onClick={() => setStatusFilter(item)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                    statusFilter === item
                      ? 'bg-white dark:bg-slate-700 text-slate-900 dark:text-slate-100 shadow-xs'
                      : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
                  }`}
                >
                  {item}
                </button>
              )
            )}
          </div>
        </div>
      </section>

      {/* Add / Edit Assignment Form */}
      {showForm && (
        <section className="rounded-xl border border-indigo-200 dark:border-indigo-900/60 bg-white dark:bg-slate-900 p-6">
          <h3 className="font-display text-base font-semibold text-slate-900 dark:text-slate-100 mb-4">
            {editingId ? 'Edit Assignment' : 'Add College Assignment'}
          </h3>
          <form onSubmit={handleSubmit} className="space-y-4">
            {formError && (
              <div
                role="alert"
                className="rounded-lg border border-red-200 dark:border-red-900/60 bg-red-50 dark:bg-red-950/50 px-3.5 py-2.5 text-sm text-red-700 dark:text-red-300"
              >
                {formError}
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="asg-subject"
                  className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5"
                >
                  Subject Name
                </label>
                <input
                  id="asg-subject"
                  type="text"
                  value={subject}
                  onChange={(e) => {
                    setSubject(e.target.value);
                    if (formError) setFormError('');
                  }}
                  placeholder="e.g., Operating Systems"
                  className="w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 px-3.5 py-2.5 text-sm text-slate-900 dark:text-slate-100 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
                />
              </div>

              <div>
                <label
                  htmlFor="asg-title"
                  className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5"
                >
                  Assignment Title
                </label>
                <input
                  id="asg-title"
                  type="text"
                  value={title}
                  onChange={(e) => {
                    setTitle(e.target.value);
                    if (formError) setFormError('');
                  }}
                  placeholder="e.g., Lab 04: Memory Allocator"
                  className="w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 px-3.5 py-2.5 text-sm text-slate-900 dark:text-slate-100 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="asg-date"
                  className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5"
                >
                  Submission Date
                </label>
                <input
                  id="asg-date"
                  type="date"
                  value={submissionDate}
                  onChange={(e) => setSubmissionDate(e.target.value)}
                  className="w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 px-3.5 py-2.5 text-sm font-mono text-slate-900 dark:text-slate-100 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
                />
              </div>

              <div>
                <label
                  htmlFor="asg-status"
                  className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5"
                >
                  Status
                </label>
                <select
                  id="asg-status"
                  value={status}
                  onChange={(e) => setStatus(e.target.value as AssignmentStatus)}
                  className="w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 px-3.5 py-2.5 text-sm text-slate-900 dark:text-slate-100 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
                >
                  <option value="Not Started">Not Started</option>
                  <option value="In Progress">In Progress</option>
                  <option value="Submitted">Submitted</option>
                </select>
              </div>
            </div>

            <div>
              <label
                htmlFor="asg-notes"
                className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5"
              >
                Submission Notes (optional)
              </label>
              <input
                id="asg-notes"
                type="text"
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Rubric details, teammate info, or repository link..."
                className="w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 px-3.5 py-2.5 text-sm text-slate-900 dark:text-slate-100 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
              />
            </div>

            <div className="flex items-center justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={resetForm}
                className="rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 px-4 py-2 text-sm font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-700"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="rounded-lg bg-indigo-600 hover:bg-indigo-700 px-4 py-2 text-sm font-medium text-white"
              >
                {editingId ? 'Save Assignment' : 'Save Assignment'}
              </button>
            </div>
          </form>
        </section>
      )}

      {/* Assignments Table / Cards */}
      <section className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 overflow-hidden">
        {filteredAssignments.length === 0 ? (
          <div className="p-12 text-center">
            <BookOpen className="mx-auto h-9 w-9 text-slate-300 dark:text-slate-600" />
            <h3 className="mt-3 font-display text-base font-semibold text-slate-900 dark:text-slate-100">
              No assignments found
            </h3>
            <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
              Add a course assignment to track upcoming submission deadlines.
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/50 text-xs font-medium text-slate-500 dark:text-slate-400">
                  <th className="py-3.5 px-5">Subject &amp; Assignment</th>
                  <th className="py-3.5 px-4 whitespace-nowrap">Submission Date</th>
                  <th className="py-3.5 px-4 whitespace-nowrap">Deadline Alert</th>
                  <th className="py-3.5 px-4 whitespace-nowrap">Status</th>
                  <th className="py-3.5 px-5 text-right whitespace-nowrap">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800 text-sm">
                {filteredAssignments.map((assignment) => {
                  const daysLeft = getDaysUntil(assignment.submissionDate);
                  const isSubmitted = assignment.status === 'Submitted';
                  const isOverdue = !isSubmitted && daysLeft < 0;
                  const isUpcoming = !isSubmitted && daysLeft >= 0 && daysLeft <= 3;

                  return (
                    <tr
                      key={assignment.id}
                      className={`transition-colors ${
                        isOverdue
                          ? 'bg-red-50/40 dark:bg-red-950/15'
                          : isUpcoming
                            ? 'bg-amber-50/40 dark:bg-amber-950/15'
                            : 'hover:bg-slate-50/70 dark:hover:bg-slate-800/40'
                      }`}
                    >
                      <td className="py-4 px-5 max-w-md">
                        <p className="text-xs font-medium text-indigo-600 dark:text-indigo-400">
                          {assignment.subject}
                        </p>
                        <p className="mt-0.5 font-semibold text-slate-900 dark:text-slate-100">
                          {assignment.title}
                        </p>
                        {assignment.notes && (
                          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                            {assignment.notes}
                          </p>
                        )}
                      </td>

                      <td className="py-4 px-4 font-mono text-xs tabular-nums text-slate-700 dark:text-slate-300 whitespace-nowrap">
                        {formatReadableDate(assignment.submissionDate)}
                      </td>

                      <td className="py-4 px-4 whitespace-nowrap">
                        {isSubmitted ? (
                          <span className="inline-flex items-center gap-1.5 text-xs font-medium text-emerald-600 dark:text-emerald-400">
                            <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                            Completed
                          </span>
                        ) : isOverdue ? (
                          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-red-600 dark:text-red-400">
                            <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
                            {Math.abs(daysLeft)}d overdue
                          </span>
                        ) : isUpcoming ? (
                          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-amber-600 dark:text-amber-400">
                            <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                            {daysLeft === 0
                              ? 'Due today'
                              : daysLeft === 1
                                ? 'Due tomorrow'
                                : `Due in ${daysLeft}d`}
                          </span>
                        ) : (
                          <span className="text-xs font-mono tabular-nums text-slate-500 dark:text-slate-400">
                            In {daysLeft} days
                          </span>
                        )}
                      </td>

                      <td className="py-4 px-4 whitespace-nowrap">
                        <select
                          aria-label={`Update status for ${assignment.title}`}
                          value={assignment.status}
                          onChange={(e) =>
                            onUpdateAssignment(assignment.id, {
                              status: e.target.value as AssignmentStatus,
                            })
                          }
                          className="rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 px-2.5 py-1.5 text-xs font-medium text-slate-800 dark:text-slate-200 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
                        >
                          <option value="Not Started">Not Started</option>
                          <option value="In Progress">In Progress</option>
                          <option value="Submitted">Submitted</option>
                        </select>
                      </td>

                      <td className="py-4 px-5 text-right whitespace-nowrap">
                        <div className="inline-flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => handleStartEdit(assignment)}
                            aria-label={`Edit ${assignment.title}`}
                            className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100 hover:text-slate-800 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-slate-200 transition-colors"
                          >
                            <Pencil className="h-4 w-4" />
                          </button>
                          <button
                            type="button"
                            onClick={() => onDeleteAssignment(assignment)}
                            aria-label={`Delete ${assignment.title}`}
                            className="rounded-lg p-1.5 text-red-500 hover:bg-red-50 hover:text-red-700 dark:text-red-400 dark:hover:bg-red-950/40 transition-colors"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  );
}
