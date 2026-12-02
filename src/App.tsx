import { useCallback, useEffect, useState } from 'react';
import { ConfirmModal } from './components/ConfirmModal';
import { Sidebar } from './components/Sidebar';
import { TaskFormModal } from './components/TaskFormModal';
import { ToastContainer } from './components/ToastContainer';
import { TopBar } from './components/TopBar';
import { AnalyticsPage } from './pages/AnalyticsPage';
import { AssignmentsPage } from './pages/AssignmentsPage';
import { DashboardPage } from './pages/DashboardPage';
import { NotesPage } from './pages/NotesPage';
import { SettingsPage } from './pages/SettingsPage';
import { StudyPlannerPage } from './pages/StudyPlannerPage';
import { TasksPage } from './pages/TasksPage';
import { getTodayString } from './utils/dateUtils';
import {
  DEFAULT_PREFERENCES,
  STORAGE_KEYS,
  initializeSeedDataIfNeeded,
  resetAllToSampleData,
  writeStorage,
} from './utils/storage';
import type {
  Assignment,
  ConfirmDialogState,
  NavPage,
  Note,
  StudySession,
  Task,
  TaskPriority,
  ThemeMode,
  ToastMessage,
  UserPreferences,
} from './utils/types';

function createId(prefix: string): string {
  return `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
}

export default function App() {
  const [activePage, setActivePage] = useState<NavPage>('dashboard');
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  const [tasks, setTasks] = useState<Task[]>([]);
  const [assignments, setAssignments] = useState<Assignment[]>([]);
  const [studySessions, setStudySessions] = useState<StudySession[]>([]);
  const [notes, setNotes] = useState<Note[]>([]);
  const [preferences, setPreferences] =
    useState<UserPreferences>(DEFAULT_PREFERENCES);
  const [hydrated, setHydrated] = useState(false);

  const [taskModalOpen, setTaskModalOpen] = useState(false);
  const [editingTask, setEditingTask] = useState<Task | null>(null);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);
  const [confirmDialog, setConfirmDialog] = useState<ConfirmDialogState>({
    isOpen: false,
    title: '',
    message: '',
    onConfirm: () => {},
  });

  const addToast = useCallback(
    (type: ToastMessage['type'], message: string) => {
      const id = createId('toast');
      setToasts((prev) => [...prev, { id, type, message }]);
      window.setTimeout(() => {
        setToasts((prev) => prev.filter((t) => t.id !== id));
      }, 3600);
    },
    []
  );

  const dismissToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  // Hydrate initial state from Local Storage or seed first-time sample data
  useEffect(() => {
    const initial = initializeSeedDataIfNeeded();
    setTasks(initial.tasks);
    setAssignments(initial.assignments);
    setStudySessions(initial.studySessions);
    setNotes(initial.notes);
    setPreferences(initial.preferences);
    setHydrated(true);
  }, []);

  // Sync theme class on document root
  useEffect(() => {
    const root = document.documentElement;
    if (preferences.theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [preferences.theme]);

  // Persist slices to Local Storage after hydration
  useEffect(() => {
    if (!hydrated) return;
    writeStorage(STORAGE_KEYS.TASKS, tasks);
  }, [tasks, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    writeStorage(STORAGE_KEYS.ASSIGNMENTS, assignments);
  }, [assignments, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    writeStorage(STORAGE_KEYS.STUDY_SESSIONS, studySessions);
  }, [studySessions, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    writeStorage(STORAGE_KEYS.NOTES, notes);
  }, [notes, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    writeStorage(STORAGE_KEYS.PREFERENCES, preferences);
  }, [preferences, hydrated]);

  // Task handlers
  const handleSaveTask = (data: {
    title: string;
    description: string;
    priority: TaskPriority;
    deadline: string;
  }) => {
    if (editingTask) {
      setTasks((prev) =>
        prev.map((t) => (t.id === editingTask.id ? { ...t, ...data } : t))
      );
      addToast('success', 'Task updated successfully.');
      setEditingTask(null);
    } else {
      const newTask: Task = {
        id: createId('task'),
        ...data,
        completed: false,
        createdAt: getTodayString(),
      };
      setTasks((prev) => [newTask, ...prev]);
      addToast('success', 'New task added to your queue.');
    }
  };

  const handleToggleTask = (id: string) => {
    setTasks((prev) =>
      prev.map((t) => {
        if (t.id !== id) return t;
        const nextCompleted = !t.completed;
        return {
          ...t,
          completed: nextCompleted,
          completedAt: nextCompleted ? getTodayString() : undefined,
        };
      })
    );
  };

  const handleRequestDeleteTask = (task: Task) => {
    setConfirmDialog({
      isOpen: true,
      title: 'Delete Task',
      message: `Are you sure you want to delete "${task.title}"? This action cannot be undone.`,
      confirmLabel: 'Delete Task',
      onConfirm: () => {
        setTasks((prev) => prev.filter((t) => t.id !== task.id));
        addToast('success', 'Task deleted.');
      },
    });
  };

  // Assignment handlers
  const handleAddAssignment = (
    data: Omit<Assignment, 'id' | 'createdAt'>
  ) => {
    const newAsg: Assignment = {
      id: createId('asg'),
      ...data,
      createdAt: getTodayString(),
    };
    setAssignments((prev) => [newAsg, ...prev]);
    addToast('success', 'Assignment added to tracker.');
  };

  const handleUpdateAssignment = (
    id: string,
    data: Partial<Omit<Assignment, 'id' | 'createdAt'>>
  ) => {
    setAssignments((prev) =>
      prev.map((a) => (a.id === id ? { ...a, ...data } : a))
    );
    addToast('success', 'Assignment updated.');
  };

  const handleRequestDeleteAssignment = (assignment: Assignment) => {
    setConfirmDialog({
      isOpen: true,
      title: 'Delete Assignment',
      message: `Remove "${assignment.title}" (${assignment.subject}) from your tracker?`,
      confirmLabel: 'Delete Assignment',
      onConfirm: () => {
        setAssignments((prev) => prev.filter((a) => a.id !== assignment.id));
        addToast('success', 'Assignment removed.');
      },
    });
  };

  // Study Session handlers
  const handleAddSession = (
    data: Omit<StudySession, 'id' | 'createdAt' | 'completed'>
  ) => {
    const newSession: StudySession = {
      id: createId('ses'),
      ...data,
      completed: false,
      createdAt: getTodayString(),
    };
    setStudySessions((prev) => [newSession, ...prev]);
    addToast('success', 'Study session scheduled.');
  };

  const handleToggleSession = (id: string) => {
    setStudySessions((prev) =>
      prev.map((s) => (s.id === id ? { ...s, completed: !s.completed } : s))
    );
  };

  const handleRequestDeleteSession = (session: StudySession) => {
    setConfirmDialog({
      isOpen: true,
      title: 'Delete Study Session',
      message: `Remove planned session "${session.topic}" (${session.subject})?`,
      confirmLabel: 'Delete Session',
      onConfirm: () => {
        setStudySessions((prev) => prev.filter((s) => s.id !== session.id));
        addToast('success', 'Study session deleted.');
      },
    });
  };

  // Notes handlers
  const handleAddNote = (data: {
    subject: string;
    title: string;
    content: string;
  }) => {
    const today = getTodayString();
    const newNote: Note = {
      id: createId('note'),
      ...data,
      createdAt: today,
      updatedAt: today,
    };
    setNotes((prev) => [newNote, ...prev]);
    addToast('success', 'Note saved.');
  };

  const handleUpdateNote = (
    id: string,
    data: { subject: string; title: string; content: string }
  ) => {
    setNotes((prev) =>
      prev.map((n) =>
        n.id === id ? { ...n, ...data, updatedAt: getTodayString() } : n
      )
    );
    addToast('success', 'Note updated.');
  };

  const handleRequestDeleteNote = (note: Note) => {
    setConfirmDialog({
      isOpen: true,
      title: 'Delete Note',
      message: `Delete "${note.title}" from ${note.subject}? This cannot be undone.`,
      confirmLabel: 'Delete Note',
      onConfirm: () => {
        setNotes((prev) => prev.filter((n) => n.id !== note.id));
        addToast('success', 'Note deleted.');
      },
    });
  };

  // Settings & Data handlers
  const handleToggleTheme = (theme: ThemeMode) => {
    setPreferences((prev) => ({ ...prev, theme }));
  };

  const handleSavePreferences = (updated: UserPreferences) => {
    setPreferences(updated);
    addToast('success', 'Preferences saved to Local Storage.');
  };

  const handleExportData = () => {
    try {
      const payload = {
        exportedAt: new Date().toISOString(),
        preferences,
        tasks,
        assignments,
        studySessions,
        notes,
      };
      const blob = new Blob([JSON.stringify(payload, null, 2)], {
        type: 'application/json',
      });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `student-productivity-hub-backup-${getTodayString()}.json`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
      addToast('success', 'Workspace backup downloaded.');
    } catch {
      addToast('error', 'Could not export workspace backup.');
    }
  };

  const handleRequestResetData = () => {
    setConfirmDialog({
      isOpen: true,
      title: 'Reset Workspace to Sample Data',
      message:
        'This will replace your current tasks, assignments, study sessions, and notes with the default academic sample data. Your profile preferences will be preserved.',
      confirmLabel: 'Reset Data',
      onConfirm: () => {
        const fresh = resetAllToSampleData();
        setTasks(fresh.tasks);
        setAssignments(fresh.assignments);
        setStudySessions(fresh.studySessions);
        setNotes(fresh.notes);
        addToast('info', 'Workspace restored to sample data.');
      },
    });
  };

  return (
    <div className="min-h-screen flex bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100">
      <Sidebar
        activePage={activePage}
        onNavigate={setActivePage}
        preferences={preferences}
        onToggleTheme={handleToggleTheme}
        mobileOpen={mobileNavOpen}
        onCloseMobile={() => setMobileNavOpen(false)}
      />

      <div className="flex-1 flex flex-col min-w-0">
        <TopBar
          activePage={activePage}
          onOpenMobileNav={() => setMobileNavOpen(true)}
          onQuickAddTask={() => {
            setEditingTask(null);
            setTaskModalOpen(true);
          }}
        />

        <main className="flex-1 px-4 sm:px-6 lg:px-8 py-6 max-w-7xl w-full mx-auto">
          {activePage === 'dashboard' && (
            <DashboardPage
              preferences={preferences}
              tasks={tasks}
              assignments={assignments}
              studySessions={studySessions}
              onNavigate={setActivePage}
              onToggleTask={handleToggleTask}
              onToggleSession={handleToggleSession}
            />
          )}

          {activePage === 'tasks' && (
            <TasksPage
              tasks={tasks}
              onOpenNewTask={() => {
                setEditingTask(null);
                setTaskModalOpen(true);
              }}
              onEditTask={(task) => {
                setEditingTask(task);
                setTaskModalOpen(true);
              }}
              onToggleTask={handleToggleTask}
              onDeleteTask={handleRequestDeleteTask}
            />
          )}

          {activePage === 'assignments' && (
            <AssignmentsPage
              assignments={assignments}
              onAddAssignment={handleAddAssignment}
              onUpdateAssignment={handleUpdateAssignment}
              onDeleteAssignment={handleRequestDeleteAssignment}
            />
          )}

          {activePage === 'planner' && (
            <StudyPlannerPage
              sessions={studySessions}
              onAddSession={handleAddSession}
              onToggleSession={handleToggleSession}
              onDeleteSession={handleRequestDeleteSession}
            />
          )}

          {activePage === 'notes' && (
            <NotesPage
              notes={notes}
              onAddNote={handleAddNote}
              onUpdateNote={handleUpdateNote}
              onDeleteNote={handleRequestDeleteNote}
            />
          )}

          {activePage === 'analytics' && (
            <AnalyticsPage
              tasks={tasks}
              assignments={assignments}
              studySessions={studySessions}
            />
          )}

          {activePage === 'settings' && (
            <SettingsPage
              preferences={preferences}
              onSavePreferences={handleSavePreferences}
              onExportData={handleExportData}
              onRequestResetData={handleRequestResetData}
            />
          )}
        </main>
      </div>

      <TaskFormModal
        isOpen={taskModalOpen}
        editingTask={editingTask}
        onClose={() => {
          setTaskModalOpen(false);
          setEditingTask(null);
        }}
        onSave={handleSaveTask}
      />

      <ConfirmModal
        dialog={confirmDialog}
        onCancel={() =>
          setConfirmDialog((prev) => ({ ...prev, isOpen: false }))
        }
      />

      <ToastContainer toasts={toasts} onDismiss={dismissToast} />
    </div>
  );
}
