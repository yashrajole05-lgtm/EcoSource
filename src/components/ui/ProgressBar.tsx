interface ProgressBarProps {
  value: number;
  max?: number;
  className?: string;
  showLabel?: boolean;
  size?: 'sm' | 'md';
  color?: 'forest' | 'teal';
}

export function ProgressBar({ value, max = 100, className = '', showLabel, size = 'md', color = 'forest' }: ProgressBarProps) {
  const pct = Math.min(100, Math.max(0, (value / max) * 100));
  const colors = { forest: 'bg-forest-500', teal: 'bg-teal-500' };
  return (
    <div className={`flex items-center gap-2 ${className}`}>
      <div className={`flex-1 rounded-full bg-sage-100 overflow-hidden ${size === 'sm' ? 'h-1.5' : 'h-2'}`}>
        <div className={`${colors[color]} h-full rounded-full transition-all duration-500 ease-out`} style={{ width: `${pct}%` }} />
      </div>
      {showLabel && <span className="text-xs font-medium text-ink-600 tabular-nums w-9 text-right">{Math.round(pct)}%</span>}
    </div>
  );
}
