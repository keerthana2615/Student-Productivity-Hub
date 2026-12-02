interface DonutChartProps {
  percentage: number;
  label: string;
  sublabel: string;
}

export function DonutChart({ percentage, label, sublabel }: DonutChartProps) {
  const clamped = Math.max(0, Math.min(100, Math.round(percentage)));
  const radius = 56;
  const strokeWidth = 12;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (clamped / 100) * circumference;

  return (
    <div className="flex flex-col items-center justify-center">
      <div className="relative h-40 w-40">
        <svg viewBox="0 0 144 144" className="h-full w-full -rotate-90">
          <circle
            cx="72"
            cy="72"
            r={radius}
            fill="none"
            stroke="currentColor"
            strokeWidth={strokeWidth}
            className="text-slate-100 dark:text-slate-800"
          />
          <circle
            cx="72"
            cy="72"
            r={radius}
            fill="none"
            stroke="url(#sph-donut-gradient)"
            strokeWidth={strokeWidth}
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={offset}
            className="transition-all duration-300"
          />
          <defs>
            <linearGradient id="sph-donut-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#4F46E5" />
              <stop offset="100%" stopColor="#7C3AED" />
            </linearGradient>
          </defs>
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
          <span className="font-mono text-2xl font-bold tabular-nums text-slate-900 dark:text-slate-100">
            {clamped}%
          </span>
          <span className="text-xs text-slate-500 dark:text-slate-400">
            {label}
          </span>
        </div>
      </div>
      <p className="mt-2 text-xs text-slate-500 dark:text-slate-400 text-center">
        {sublabel}
      </p>
    </div>
  );
}
