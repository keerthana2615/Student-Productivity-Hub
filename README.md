# Student Productivity Hub

A modern, responsive SaaS-style academic workspace built for college students to organize tasks, track assignment deadlines, plan daily study sessions, curate subject notes, and monitor productivity analytics—all persisted offline in browser Local Storage without requiring a backend server.

---

## Problem Statement

Engineering and college students frequently juggle coursework, lab submissions, exam preparation, and project milestones across disconnected tools—sticky notes, spreadsheets, and generic to-do lists. Switching between fragmented apps makes it difficult to spot approaching assignment deadlines, maintain consistent daily study habits, or measure weekly academic progress.

## Project Objectives

- Provide a centralized, distraction-free dashboard tailored specifically to college workflows.
- Unify task prioritization, assignment deadline tracking, daily study scheduling, and subject note-taking in a single interface.
- Deliver immediate visual feedback on productivity through interactive weekly charts and completion metrics.
- Persist all user data reliably in the browser using Local Storage with zero backend dependencies.
- Demonstrate clean, modular React architecture suitable for an engineering student's software portfolio.

---

## Technologies Used

- **React 19** — Component-based UI architecture with Hooks
- **TypeScript** — Type-safe domain models and state management
- **Vite** — Fast development server and production bundler
- **Tailwind CSS v4** — Utility-first responsive styling with Light & Dark themes
- **HTML5 & CSS3** — Semantic markup, accessible forms, and responsive layouts
- **Lucide React** — Crisp vector iconography
- **Browser Local Storage** — Client-side data persistence and JSON backup export

---

## Main Features

### 1. Unified Dashboard
- Personalized student welcome banner with current date, degree, and semester details.
- Four-column KPI summary: Total Tasks, Completed Tasks, Pending Assignments, and 7-Day Study Focus.
- Interactive Weekly Productivity chart toggling between study hours and completed tasks.
- Upcoming Deadlines feed sorting urgent tasks and assignments chronologically.
- Quick-checklists for today's scheduled study sessions and priority tasks.

### 2. Task Management
- Create, edit, delete, and toggle completion status on academic tasks.
- Assign priority levels (`High`, `Medium`, `Low`) and target deadlines.
- Filter tasks by status (`All`, `Pending`, `Completed`), priority, and keyword search.
- Automatic overdue indicators for missed deadlines.

### 3. Assignment Tracker
- Log college assignments with subject name, title, submission date, status (`Not Started`, `In Progress`, `Submitted`), and optional rubric notes.
- Inline status updates and filter tabs by submission state.
- Visual urgency highlights for assignments due within 3 days or overdue.

### 4. Study Planner
- Schedule daily study sessions with subject, topic, date, start time, and duration.
- View planned sessions filtered by Today, Upcoming, or All dates.
- Track total scheduled study hours vs. completed focus time.

### 5. Subject Notes
- Create, edit, and delete lecture or revision notes.
- Automatically group and filter notes by subject with live keyword search and word counts.

### 6. Productivity Analytics
- Task completion percentage ring chart and assignment submission summary.
- Weekly productivity bar chart with interactive day-by-day tooltips.
- Priority-level completion bars and subject-wise study time distribution.

### 7. Settings & Data Management
- Customize profile name, major, semester, and daily study goal.
- Toggle Light / Dark mode with immediate preview and persistence.
- Export all workspace data as a JSON backup or reset to preloaded sample academic data (with confirmation dialogs before destructive actions).

---

## Project Folder Structure

```text
student-productivity-hub/
├── public/
│   └── favicon.svg
├── src/
│   ├── assets/
│   │   └── images/
│   │       └── avatar_student_profile_*.jpg
│   ├── components/
│   │   ├── ConfirmModal.tsx
│   │   ├── DonutChart.tsx
│   │   ├── Sidebar.tsx
│   │   ├── TaskFormModal.tsx
│   │   ├── ToastContainer.tsx
│   │   ├── TopBar.tsx
│   │   └── WeeklyChart.tsx
│   ├── pages/
│   │   ├── AnalyticsPage.tsx
│   │   ├── AssignmentsPage.tsx
│   │   ├── DashboardPage.tsx
│   │   ├── NotesPage.tsx
│   │   ├── SettingsPage.tsx
│   │   ├── StudyPlannerPage.tsx
│   │   └── TasksPage.tsx
│   ├── styles/
│   │   └── index.css
│   ├── utils/
│   │   ├── dateUtils.ts
│   │   ├── storage.ts
│   │   └── types.ts
│   ├── App.tsx
│   └── main.tsx
├── .gitignore
├── index.html
├── metadata.json
├── package.json
├── tsconfig.json
├── vite.config.ts
└── README.md
```

---

## Installation Instructions

1. **Clone the repository**
   ```bash
   git clone https://github.com/<your-username>/student-productivity-hub.git
   cd student-productivity-hub
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

---

## Execution Instructions

- **Start the development server**
  ```bash
  npm run dev
  ```
  Open `http://localhost:3000` in your browser.

- **Type-check the codebase**
  ```bash
  npm run lint
  ```

- **Build for production**
  ```bash
  npm run build
  ```

- **Preview the production build locally**
  ```bash
  npm run preview
  ```

---

## Screenshots

> Add screenshots of your running application to a `docs/screenshots/` folder and update the paths below.

| View | Preview Placeholder |
| :--- | :--- |
| Dashboard Overview | `![Dashboard Overview](./docs/screenshots/dashboard.png)` |
| Task Management | `![Task Management](./docs/screenshots/tasks.png)` |
| Assignment Tracker | `![Assignment Tracker](./docs/screenshots/assignments.png)` |
| Study Planner & Analytics | `![Productivity Analytics](./docs/screenshots/analytics.png)` |

---

## Future Enhancements

- Built-in Pomodoro focus timer linked directly to Study Planner sessions.
- Semester GPA & grade weightage calculator per subject.
- Calendar grid view (Month / Week) with `.ics` export support.
- Markdown preview and code-block highlighting inside Subject Notes.
- Optional cloud synchronization via Firebase or Supabase for multi-device access.

---

## Exporting / Downloading the Project

To download or reuse this project locally:
1. Export or download the project archive from your workspace (or clone from your GitHub remote once pushed).
2. Extract the archive into a local folder, run `npm install`, and start with `npm run dev`.
3. Inside the running app, navigate to **Settings → Export JSON Backup** at any time to download a portable copy of your Local Storage workspace data.

---

## Author

- **Name:** `[Your Full Name]`
- **Degree / Branch:** `[Your Engineering Branch, e.g., B.Tech Computer Science]`
- **Email:** `[your.email@example.com]`
- **LinkedIn:** `[https://linkedin.com/in/your-profile]`

## GitHub Repository

- **Repository URL:** `https://github.com/<your-username>/student-productivity-hub`
- **License:** MIT License
