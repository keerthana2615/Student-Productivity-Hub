import { useEffect, useState } from 'react';
import { Download, Moon, RotateCcw, Save, Sun } from 'lucide-react';
import type { ThemeMode, UserPreferences } from '../utils/types';

interface SettingsPageProps {
  preferences: UserPreferences;
  onSavePreferences: (updated: UserPreferences) => void;
  onExportData: () => void;
  onRequestResetData: () => void;
}

export function SettingsPage({
  preferences,
  onSavePreferences,
  onExportData,
  onRequestResetData,
}: SettingsPageProps) {
  const [profileName, setProfileName] = useState(preferences.profileName);
  const [major, setMajor] = useState(preferences.major);
  const [semester, setSemester] = useState(preferences.semester);
  const [theme, setTheme] = useState<ThemeMode>(preferences.theme);
  const [dailyGoal, setDailyGoal] = useState(
    String(preferences.dailyStudyGoalMinutes)
  );
  const [error, setError] = useState('');

  useEffect(() => {
    setProfileName(preferences.profileName);
    setMajor(preferences.major);
    setSemester(preferences.semester);
    setTheme(preferences.theme);
    setDailyGoal(String(preferences.dailyStudyGoalMinutes));
  }, [preferences]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!profileName.trim()) {
      setError('Profile name cannot be empty.');
      return;
    }
    const goalNum = Number(dailyGoal);
    if (Number.isNaN(goalNum) || goalNum < 15 || goalNum > 720) {
      setError('Daily study goal must be between 15 and 720 minutes.');
      return;
    }

    onSavePreferences({
      profileName: profileName.trim(),
      major: major.trim() || 'Engineering Student',
      semester: semester.trim() || 'Current Semester',
      theme,
      dailyStudyGoalMinutes: goalNum,
    });
    setError('');
  };

  const handleImmediateThemeChange = (nextTheme: ThemeMode) => {
    setTheme(nextTheme);
    onSavePreferences({
      ...preferences,
      profileName: profileName.trim() || preferences.profileName,
      major: major.trim() || preferences.major,
      semester: semester.trim() || preferences.semester,
      theme: nextTheme,
    });
  };

  return (
    <div className="max-w-3xl space-y-6">
      {/* Profile & Preferences Form */}
      <section className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6">
        <h2 className="font-display text-lg font-semibold text-slate-900 dark:text-slate-100">
          Student Profile &amp; Preferences
        </h2>
        <p className="text-sm text-slate-500 dark:text-slate-400 mt-0.5">
          Personalize your dashboard greeting, academic details, and appearance. All settings persist in browser Local Storage.
        </p>

        <form onSubmit={handleSubmit} className="mt-6 space-y-5">
          {error && (
            <div
              role="alert"
              className="rounded-lg border border-red-200 dark:border-red-900/60 bg-red-50 dark:bg-red-950/50 px-3.5 py-2.5 text-sm text-red-700 dark:text-red-300"
            >
              {error}
            </div>
          )}

          <div>
            <label
              htmlFor="pref-name"
              className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5"
            >
              Profile Name
            </label>
            <input
              id="pref-name"
              type="text"
              value={profileName}
              onChange={(e) => {
                setProfileName(e.target.value);
                if (error) setError('');
              }}
              placeholder="Enter your full name"
              className="w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 px-3.5 py-2.5 text-sm text-slate-900 dark:text-slate-100 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="pref-major"
                className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5"
              >
                Degree / Major
              </label>
              <input
                id="pref-major"
                type="text"
                value={major}
                onChange={(e) => setMajor(e.target.value)}
                placeholder="e.g., B.Tech Computer Science"
                className="w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 px-3.5 py-2.5 text-sm text-slate-900 dark:text-slate-100 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
              />
            </div>

            <div>
              <label
                htmlFor="pref-semester"
                className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5"
              >
                Current Term / Semester
              </label>
              <input
                id="pref-semester"
                type="text"
                value={semester}
                onChange={(e) => setSemester(e.target.value)}
                placeholder="e.g., Semester 5"
                className="w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 px-3.5 py-2.5 text-sm text-slate-900 dark:text-slate-100 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="pref-goal"
                className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5"
              >
                Daily Study Goal (minutes)
              </label>
              <input
                id="pref-goal"
                type="number"
                min={15}
                max={720}
                value={dailyGoal}
                onChange={(e) => setDailyGoal(e.target.value)}
                className="w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 px-3.5 py-2.5 text-sm font-mono tabular-nums text-slate-900 dark:text-slate-100 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
              />
            </div>

            <div>
              <span className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">
                Theme Mode
              </span>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => handleImmediateThemeChange('light')}
                  className={`flex items-center justify-center gap-2 rounded-lg border px-3.5 py-2.5 text-sm font-medium transition-colors ${
                    theme === 'light'
                      ? 'border-indigo-600 bg-indigo-50 text-indigo-700 dark:bg-indigo-950/60 dark:text-indigo-300'
                      : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800'
                  }`}
                >
                  <Sun className="h-4 w-4" aria-hidden="true" />
                  <span>Light</span>
                </button>
                <button
                  type="button"
                  onClick={() => handleImmediateThemeChange('dark')}
                  className={`flex items-center justify-center gap-2 rounded-lg border px-3.5 py-2.5 text-sm font-medium transition-colors ${
                    theme === 'dark'
                      ? 'border-indigo-500 bg-indigo-50 text-indigo-700 dark:bg-indigo-950/60 dark:text-indigo-300'
                      : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800'
                  }`}
                >
                  <Moon className="h-4 w-4" aria-hidden="true" />
                  <span>Dark</span>
                </button>
              </div>
            </div>
          </div>

          <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex justify-end">
            <button
              type="submit"
              className="inline-flex items-center gap-2 rounded-lg bg-indigo-600 hover:bg-indigo-700 px-5 py-2.5 text-sm font-medium text-white transition-colors"
            >
              <Save className="h-4 w-4" aria-hidden="true" />
              <span>Save Preferences</span>
            </button>
          </div>
        </form>
      </section>

      {/* Data Management */}
      <section className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6">
        <h2 className="font-display text-base font-semibold text-slate-900 dark:text-slate-100">
          Workspace Data Management
        </h2>
        <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
          Export a JSON backup of your tasks, assignments, study schedule, and notes, or restore default academic sample data.
        </p>

        <div className="mt-5 flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={onExportData}
            className="inline-flex items-center gap-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 px-4 py-2 text-sm font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors"
          >
            <Download className="h-4 w-4 text-indigo-600 dark:text-indigo-400" aria-hidden="true" />
            <span>Export JSON Backup</span>
          </button>

          <button
            type="button"
            onClick={onRequestResetData}
            className="inline-flex items-center gap-2 rounded-lg border border-red-200 dark:border-red-900/60 bg-white dark:bg-slate-800 px-4 py-2 text-sm font-medium text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/40 transition-colors"
          >
            <RotateCcw className="h-4 w-4" aria-hidden="true" />
            <span>Reset to Sample Data</span>
          </button>
        </div>
      </section>
    </div>
  );
}
