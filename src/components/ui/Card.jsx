import { clsx } from 'clsx';

export default function Card({ children, className, variant = 'card', hover = false, ...props }) {
  const variants = {
    card: 'surface-card',
    low: 'surface-low',
    container: 'surface-container',
    gradient: 'gradient-primary text-white',
    glass: 'glass',
  };

  return (
    <div
      className={clsx(
        variants[variant],
        'rounded-2xl p-6 transition-all duration-300',
        hover && 'hover:shadow-[var(--shadow-elevated)] hover:-translate-y-1',
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}
