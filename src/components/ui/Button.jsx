import { clsx } from 'clsx';

export default function Button({ children, variant = 'primary', className, ...props }) {
  const base = 'inline-flex items-center justify-center gap-2 font-semibold text-body-sm rounded-full press-scale transition-all duration-300';

  const variants = {
    primary: 'gradient-primary text-white px-6 py-3 shadow-[var(--shadow-elevated)] hover:shadow-[var(--shadow-glow)]',
    secondary: 'bg-surface-container-high dark:bg-dark-surface-container-high text-primary px-6 py-3 hover:bg-surface-container-highest',
    ghost: 'text-on-surface-variant dark:text-dark-on-surface-variant px-4 py-2 hover:bg-surface-container',
    danger: 'gradient-overrun text-white px-6 py-3',
  };

  return (
    <button className={clsx(base, variants[variant], className)} {...props}>
      {children}
    </button>
  );
}
