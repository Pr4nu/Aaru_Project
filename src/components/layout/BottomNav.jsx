import { NavLink } from 'react-router-dom';

const navItems = [
  { path: '/dashboard', icon: 'dashboard', label: 'Home' },
  { path: '/expenses', icon: 'payments', label: 'Expenses' },
  { path: '/budget', icon: 'account_balance_wallet', label: 'Budget' },
  { path: '/insights', icon: 'insights', label: 'Insights' },
  { path: '/settings', icon: 'settings', label: 'Settings' },
];

export default function BottomNav() {
  return (
    <nav className="lg:hidden fixed bottom-0 left-0 right-0 z-50 glass rounded-t-2xl px-2 py-2 safe-area-bottom">
      <div className="flex items-center justify-around">
        {navItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) =>
              `flex flex-col items-center gap-1 px-3 py-2 rounded-xl transition-all duration-200 press-scale ${
                isActive
                  ? 'text-primary'
                  : 'text-on-surface-variant dark:text-dark-on-surface-variant'
              }`
            }
          >
            <span className="material-icons-outlined text-xl">{item.icon}</span>
            <span className="text-[0.625rem] font-medium">{item.label}</span>
          </NavLink>
        ))}
      </div>
    </nav>
  );
}
