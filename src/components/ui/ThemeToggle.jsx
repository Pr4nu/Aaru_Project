import { motion } from 'framer-motion';
import { useThemeStore } from '../../store/useStore';

export default function ThemeToggle() {
  const { theme, toggleTheme } = useThemeStore();
  const isDark = theme === 'dark';

  return (
    <button
      onClick={toggleTheme}
      className="relative w-14 h-7 rounded-full press-scale transition-colors duration-300"
      style={{
        backgroundColor: isDark ? 'var(--color-primary)' : 'var(--color-surface-container-high)',
      }}
      aria-label={`Switch to ${isDark ? 'light' : 'dark'} mode`}
    >
      <motion.div
        className="absolute top-0.5 w-6 h-6 rounded-full flex items-center justify-center shadow-sm"
        style={{
          backgroundColor: isDark ? 'var(--color-dark-surface)' : 'var(--color-surface-container-lowest)',
        }}
        animate={{ x: isDark ? 28 : 2 }}
        transition={{ type: 'spring', stiffness: 500, damping: 30 }}
      >
        <motion.span
          className="material-icons-outlined"
          style={{
            fontSize: '14px',
            color: isDark ? '#8885ff' : '#6f768e',
          }}
          animate={{ rotate: isDark ? 360 : 0 }}
          transition={{ duration: 0.5 }}
        >
          {isDark ? 'dark_mode' : 'light_mode'}
        </motion.span>
      </motion.div>
    </button>
  );
}
