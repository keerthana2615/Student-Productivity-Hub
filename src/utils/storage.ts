import { addDays } from './dateUtils';
import type {
  Assignment,
  Note,
  StudySession,
  Task,
  UserPreferences,
} from './types';

export const STORAGE_KEYS = {
  TASKS: 'sph_tasks_v1',
  ASSIGNMENTS: 'sph_assignments_v1',
  STUDY_SESSIONS: 'sph_study_sessions_v1',
  NOTES: 'sph_notes_v1',
  PREFERENCES: 'sph_preferences_v1',
  INITIALIZED: 'sph_initialized_v1',
} as const;

export const DEFAULT_PREFERENCES: UserPreferences = {
  profileName: 'Aarav Sharma',
  major: 'B.Tech Computer Science & Engineering',
  semester: 'Semester 5',
  theme: 'light',
  dailyStudyGoalMinutes: 180,
};

export function createSeedTasks(): Task[] {
  const now = new Date();
  return [
    {
      id: 'task-1',
      title: 'Implement Dijkstra shortest path visualizer',
      description: 'Finish priority queue relaxation step and write unit tests for weighted graphs.',
      priority: 'High',
      deadline: addDays(now, 1),
      completed: false,
      createdAt: addDays(now, -3),
    },
    {
      id: 'task-2',
      title: 'Revise OS process synchronization notes',
      description: 'Review semaphores, monitors, and classic dining philosophers deadlock avoidance.',
      priority: 'High',
      deadline: addDays(now, 0),
      completed: true,
      completedAt: addDays(now, 0),
      createdAt: addDays(now, -2),
    },
    {
      id: 'task-3',
      title: 'Practice SQL normalization problem set',
      description: 'Convert 5 sample schemas from 1NF through BCNF with dependency diagrams.',
      priority: 'Medium',
      deadline: addDays(now, 2),
      completed: false,
      createdAt: addDays(now, -2),
    },
    {
      id: 'task-4',
      title: 'Read TCP congestion control RFC summary',
      description: 'Compare AIMD, Tahoe, and Reno window recovery curves.',
      priority: 'Medium',
      deadline: addDays(now, -1),
      completed: true,
      completedAt: addDays(now, -1),
      createdAt: addDays(now, -4),
    },
    {
      id: 'task-5',
      title: 'Clean up GitHub portfolio README',
      description: 'Add architecture diagram and installation commands for semester project.',
      priority: 'Low',
      deadline: addDays(now, 5),
      completed: false,
      createdAt: addDays(now, -1),
    },
    {
      id: 'task-6',
      title: 'Solve 4 dynamic programming exercises',
      description: 'Knapsack, longest common subsequence, matrix chain multiplication, edit distance.',
      priority: 'High',
      deadline: addDays(now, -2),
      completed: true,
      completedAt: addDays(now, -2),
      createdAt: addDays(now, -5),
    },
    {
      id: 'task-7',
      title: 'Prepare circuit lab oscilloscope measurements',
      description: 'Export CSV waveforms and calculate RC time constant error margin.',
      priority: 'Low',
      deadline: addDays(now, -3),
      completed: true,
      completedAt: addDays(now, -3),
      createdAt: addDays(now, -6),
    },
  ];
}

export function createSeedAssignments(): Assignment[] {
  const now = new Date();
  return [
    {
      id: 'asg-1',
      subject: 'Data Structures & Algorithms',
      title: 'Lab 06: Balanced AVL & Red-Black Tree Benchmark',
      submissionDate: addDays(now, 2),
      status: 'In Progress',
      notes: 'Benchmark insertion latency for 100k random keys.',
      createdAt: addDays(now, -5),
    },
    {
      id: 'asg-2',
      subject: 'Database Management Systems',
      title: 'ER-to-Relational Schema Design & Indexing Report',
      submissionDate: addDays(now, 1),
      status: 'Not Started',
      notes: 'Include B+ tree index justification for student enrollment queries.',
      createdAt: addDays(now, -4),
    },
    {
      id: 'asg-3',
      subject: 'Operating Systems',
      title: 'Custom Round-Robin CPU Scheduler Simulation',
      submissionDate: addDays(now, 5),
      status: 'In Progress',
      notes: 'Measure turnaround time and waiting time across quantum sizes.',
      createdAt: addDays(now, -3),
    },
    {
      id: 'asg-4',
      subject: 'Computer Networks',
      title: 'Multi-Threaded HTTP/1.1 Socket Server',
      submissionDate: addDays(now, -2),
      status: 'Submitted',
      notes: 'Submitted with Wireshark packet capture verification.',
      createdAt: addDays(now, -9),
    },
    {
      id: 'asg-5',
      subject: 'Software Engineering',
      title: 'System Requirements Specification (SRS) Document',
      submissionDate: addDays(now, 8),
      status: 'Not Started',
      notes: 'Follow IEEE 830 template with use-case sequence diagrams.',
      createdAt: addDays(now, -1),
    },
  ];
}

export function createSeedStudySessions(): StudySession[] {
  const now = new Date();
  return [
    {
      id: 'ses-1',
      subject: 'Data Structures & Algorithms',
      topic: 'Graph Traversal & Shortest Path Algorithms',
      date: addDays(now, 0),
      startTime: '09:00',
      durationMinutes: 90,
      completed: true,
      createdAt: addDays(now, -1),
    },
    {
      id: 'ses-2',
      subject: 'Operating Systems',
      topic: 'Virtual Memory & Page Replacement Policies',
      date: addDays(now, 0),
      startTime: '14:30',
      durationMinutes: 60,
      completed: false,
      createdAt: addDays(now, -1),
    },
    {
      id: 'ses-3',
      subject: 'Database Management Systems',
      topic: 'Transaction Isolation Levels & MVCC',
      date: addDays(now, 0),
      startTime: '18:00',
      durationMinutes: 75,
      completed: false,
      createdAt: addDays(now, 0),
    },
    {
      id: 'ses-4',
      subject: 'Computer Networks',
      topic: 'Subnetting & CIDR Routing Tables',
      date: addDays(now, -1),
      startTime: '16:00',
      durationMinutes: 110,
      completed: true,
      createdAt: addDays(now, -2),
    },
    {
      id: 'ses-5',
      subject: 'Linear Algebra',
      topic: 'Eigenvalues & Singular Value Decomposition',
      date: addDays(now, -2),
      startTime: '10:00',
      durationMinutes: 85,
      completed: true,
      createdAt: addDays(now, -3),
    },
    {
      id: 'ses-6',
      subject: 'Operating Systems',
      topic: 'Deadlock Detection & Banker Algorithm',
      date: addDays(now, -3),
      startTime: '15:00',
      durationMinutes: 95,
      completed: true,
      createdAt: addDays(now, -4),
    },
    {
      id: 'ses-7',
      subject: 'Software Engineering',
      topic: 'Design Patterns & Clean Architecture',
      date: addDays(now, -4),
      startTime: '11:00',
      durationMinutes: 60,
      completed: true,
      createdAt: addDays(now, -5),
    },
    {
      id: 'ses-8',
      subject: 'Data Structures & Algorithms',
      topic: 'Dynamic Programming & Memoization',
      date: addDays(now, -5),
      startTime: '17:00',
      durationMinutes: 120,
      completed: true,
      createdAt: addDays(now, -6),
    },
    {
      id: 'ses-9',
      subject: 'Database Management Systems',
      topic: 'B+ Tree Leaf Splitting Mechanics',
      date: addDays(now, 1),
      startTime: '10:00',
      durationMinutes: 60,
      completed: false,
      createdAt: addDays(now, 0),
    },
  ];
}

export function createSeedNotes(): Note[] {
  const now = new Date();
  return [
    {
      id: 'note-1',
      subject: 'Operating Systems',
      title: 'Page Replacement Algorithms Cheat Sheet',
      content:
        'FIFO: Simple queue, suffers from Belady’s anomaly.\n\nLRU (Least Recently Used): Replaces page unused for the longest time. Optimal approximation, no Belady’s anomaly, implemented via stack or timestamps.\n\nClock (Second Chance): Uses reference bit in circular buffer; practical balance between FIFO and LRU.',
      updatedAt: addDays(now, 0),
      createdAt: addDays(now, -3),
    },
    {
      id: 'note-2',
      subject: 'Data Structures & Algorithms',
      title: 'Time Complexities of Balanced Trees',
      content:
        'AVL Tree: Strictly balanced (|height(L) - height(R)| <= 1). Search O(log n), Insert O(log n), Delete O(log n). Faster lookups than Red-Black trees due to tighter height bound.\n\nRed-Black Tree: Relaxed balancing via coloring rules. Fewer rotations during insert/delete, preferred in standard libraries (std::map, TreeMap).',
      updatedAt: addDays(now, -1),
      createdAt: addDays(now, -4),
    },
    {
      id: 'note-3',
      subject: 'Database Management Systems',
      title: 'ACID Properties & Recovery Notes',
      content:
        'Atomicity: Write-Ahead Logging (WAL) ensures all-or-nothing execution.\nConsistency: Schema constraints and triggers preserve invariants.\nIsolation: 2PL (Two-Phase Locking) and Snapshot Isolation prevent dirty/phantom reads.\nDurability: Flushed redo logs survive power loss.',
      updatedAt: addDays(now, -2),
      createdAt: addDays(now, -5),
    },
    {
      id: 'note-4',
      subject: 'Computer Networks',
      title: 'TCP Three-Way Handshake & Flow Control',
      content:
        '1. Client sends SYN (seq = x)\n2. Server responds SYN-ACK (seq = y, ack = x + 1)\n3. Client sends ACK (ack = y + 1)\n\nFlow control uses advertised rwnd (receive window), whereas congestion control limits cwnd based on packet loss or RTT signals.',
      updatedAt: addDays(now, -3),
      createdAt: addDays(now, -6),
    },
  ];
}

export function readStorage<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export function writeStorage<T>(key: string, value: T): boolean {
  try {
    localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch {
    return false;
  }
}

export function initializeSeedDataIfNeeded(): {
  tasks: Task[];
  assignments: Assignment[];
  studySessions: StudySession[];
  notes: Note[];
  preferences: UserPreferences;
} {
  const alreadyInitialized = localStorage.getItem(STORAGE_KEYS.INITIALIZED);

  if (!alreadyInitialized) {
    const tasks = createSeedTasks();
    const assignments = createSeedAssignments();
    const studySessions = createSeedStudySessions();
    const notes = createSeedNotes();
    const preferences = DEFAULT_PREFERENCES;

    writeStorage(STORAGE_KEYS.TASKS, tasks);
    writeStorage(STORAGE_KEYS.ASSIGNMENTS, assignments);
    writeStorage(STORAGE_KEYS.STUDY_SESSIONS, studySessions);
    writeStorage(STORAGE_KEYS.NOTES, notes);
    writeStorage(STORAGE_KEYS.PREFERENCES, preferences);
    localStorage.setItem(STORAGE_KEYS.INITIALIZED, 'true');

    return { tasks, assignments, studySessions, notes, preferences };
  }

  return {
    tasks: readStorage<Task[]>(STORAGE_KEYS.TASKS, []),
    assignments: readStorage<Assignment[]>(STORAGE_KEYS.ASSIGNMENTS, []),
    studySessions: readStorage<StudySession[]>(STORAGE_KEYS.STUDY_SESSIONS, []),
    notes: readStorage<Note[]>(STORAGE_KEYS.NOTES, []),
    preferences: readStorage<UserPreferences>(
      STORAGE_KEYS.PREFERENCES,
      DEFAULT_PREFERENCES
    ),
  };
}

export function resetAllToSampleData(): {
  tasks: Task[];
  assignments: Assignment[];
  studySessions: StudySession[];
  notes: Note[];
  preferences: UserPreferences;
} {
  const tasks = createSeedTasks();
  const assignments = createSeedAssignments();
  const studySessions = createSeedStudySessions();
  const notes = createSeedNotes();
  const preferences = readStorage<UserPreferences>(
    STORAGE_KEYS.PREFERENCES,
    DEFAULT_PREFERENCES
  );

  writeStorage(STORAGE_KEYS.TASKS, tasks);
  writeStorage(STORAGE_KEYS.ASSIGNMENTS, assignments);
  writeStorage(STORAGE_KEYS.STUDY_SESSIONS, studySessions);
  writeStorage(STORAGE_KEYS.NOTES, notes);
  localStorage.setItem(STORAGE_KEYS.INITIALIZED, 'true');

  return { tasks, assignments, studySessions, notes, preferences };
}
