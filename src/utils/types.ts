export type NavPage =
  | 'dashboard'
  | 'tasks'
  | 'assignments'
  | 'planner'
  | 'notes'
  | 'analytics'
  | 'settings';

export type TaskPriority = 'High' | 'Medium' | 'Low';

export interface Task {
  id: string;
  title: string;
  description: string;
  priority: TaskPriority;
  deadline: string; // YYYY-MM-DD
  completed: boolean;
  completedAt?: string; // ISO string or YYYY-MM-DD
  createdAt: string;
}

export type AssignmentStatus = 'Not Started' | 'In Progress' | 'Submitted';

export interface Assignment {
  id: string;
  subject: string;
  title: string;
  submissionDate: string; // YYYY-MM-DD
  status: AssignmentStatus;
  notes?: string;
  createdAt: string;
}

export interface StudySession {
  id: string;
  subject: string;
  topic: string;
  date: string; // YYYY-MM-DD
  startTime: string; // HH:MM
  durationMinutes: number;
  completed: boolean;
  createdAt: string;
}

export interface Note {
  id: string;
  subject: string;
  title: string;
  content: string;
  updatedAt: string;
  createdAt: string;
}

export type ThemeMode = 'light' | 'dark';

export interface UserPreferences {
  profileName: string;
  major: string;
  semester: string;
  theme: ThemeMode;
  dailyStudyGoalMinutes: number;
}

export interface ToastMessage {
  id: string;
  type: 'success' | 'error' | 'info';
  message: string;
}

export interface ConfirmDialogState {
  isOpen: boolean;
  title: string;
  message: string;
  confirmLabel?: string;
  onConfirm: () => void;
}
