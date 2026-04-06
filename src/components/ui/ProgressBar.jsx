import { clsx } from 'clsx';

export default function ProgressBar({ value, max, color, overrun = false, className }) {
  const percentage = Math.min((value / max) * 100, 100);
  const isOverBudget = value > max;

  return (
    <div className={clsx('w-full', className)}>
      <div className="w-full h-2.5 rounded-full bg-surface-container-high dark:bg-dark-surface-container-high overflow-hidden">
        <div
          className={clsx(
            'h-full rounded-full transition-all duration-700 ease-out',
            isOverBudget ? 'gradient-overrun' : ''
          )}
          style={{
            width: `${Math.min(percentage, 100)}%`,
            backgroundColor: isOverBudget ? undefined : color || 'var(--color-primary)',
          }}
        />
      </div>
    </div>
  );
}
