import { NavLink } from 'react-router-dom';
import { useThemeStore } from '../../store/useStore';

const navItems = [
  { path: '/dashboard', icon: 'dashboard', label: 'Dashboard' },
  { path: '/expenses', icon: 'payments', label: 'Expenses' },
  { path: '/budget', icon: 'account_balance_wallet', label: 'Budget' },
  { path: '/insights', icon: 'insights', label: 'Insights' },
  { path: '/settings', icon: 'settings', label: 'Settings' },
];

export default function Sidebar() {
  const { theme, toggleTheme } = useThemeStore();

  return (
    <aside className="hidden lg:flex flex-col w-[260px] h-screen sticky top-0 surface-low p-6 justify-between">
      {/* Logo */}
      <div>
        <NavLink to="/" className="flex items-center gap-3 mb-2">
          <div className="w-10 h-10 rounded-xl gradient-primary flex items-center justify-center">
            <span className="material-icons-outlined text-white text-xl">account_balance</span>
          </div>
          <div>
            <h1 className="font-display text-lg font-bold text-on-surface dark:text-dark-on-surface">
              The Fluid Scholar
            </h1>
            <p className="text-label-sm text-on-surface-variant dark:text-dark-on-surface-variant">
              Academic Ledger
            </p>
          </div>
        </NavLink>

        {/* Navigation */}
        <nav className="mt-8 flex flex-col gap-1">
          {navItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                `flex items-center gap-3 px-4 py-3 rounded-xl text-body-sm font-medium transition-all duration-200 press-scale ${
                  isActive
                    ? 'gradient-primary text-white shadow-[var(--shadow-elevated)]'
                    : 'text-on-surface-variant dark:text-dark-on-surface-variant hover:bg-surface-container hover:dark:bg-dark-surface-container-high'
                }`
              }
            >
              <span className="material-icons-outlined text-xl">{item.icon}</span>
              {item.label}
            </NavLink>
          ))}
        </nav>
      </div>

      {/* User + Theme */}
      <div className="space-y-4">
        <button
          onClick={toggleTheme}
          className="flex items-center gap-3 w-full px-4 py-3 rounded-xl text-body-sm font-medium text-on-surface-variant dark:text-dark-on-surface-variant hover:bg-surface-container transition-all press-scale"
        >
          <span className="material-icons-outlined text-xl">
            {theme === 'dark' ? 'light_mode' : 'dark_mode'}
          </span>
          {theme === 'dark' ? 'Light Mode' : 'Dark Mode'}
        </button>

        <div className="flex items-center gap-3 px-4 py-3">
          <div className="w-9 h-9 rounded-full gradient-primary flex items-center justify-center text-white text-sm font-bold">
            AR
          </div>
          <div>
            <p className="text-body-sm font-semibold text-on-surface dark:text-dark-on-surface">
              Alex Rivera
            </p>
            <p className="text-label-sm text-on-surface-variant dark:text-dark-on-surface-variant">
              Sophomore Year
            </p>
          </div>
        </div>
      </div>
    </aside>
  );
}
