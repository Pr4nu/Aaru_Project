import { useState, useEffect } from 'react';
import { NavLink, Link } from 'react-router-dom';

export default function TopNav() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled ? 'glass shadow-[var(--shadow-ambient)]' : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl gradient-primary flex items-center justify-center">
            <span className="material-icons-outlined text-white text-lg">account_balance</span>
          </div>
          <span className="font-display text-lg font-bold text-on-surface dark:text-dark-on-surface">
            The Fluid Scholar
          </span>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-8">
          {['Home', 'Features', 'Community'].map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              className="text-body-sm font-medium text-on-surface-variant dark:text-dark-on-surface-variant hover:text-primary transition-colors"
            >
              {item}
            </a>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-4">
          <Link
            to="/dashboard"
            className="gradient-primary text-white px-6 py-2.5 rounded-full text-body-sm font-semibold press-scale shadow-[var(--shadow-elevated)] hover:shadow-[var(--shadow-glow)] transition-all duration-300"
          >
            Open Dashboard
          </Link>
        </div>

        {/* Mobile hamburger */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden text-on-surface dark:text-dark-on-surface"
        >
          <span className="material-icons-outlined text-2xl">
            {menuOpen ? 'close' : 'menu'}
          </span>
        </button>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden glass mx-4 mb-4 rounded-2xl p-6 animate-slide-up">
          <nav className="flex flex-col gap-4">
            {['Home', 'Features', 'Community'].map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                onClick={() => setMenuOpen(false)}
                className="text-body-md font-medium text-on-surface dark:text-dark-on-surface"
              >
                {item}
              </a>
            ))}
            <Link
              to="/dashboard"
              className="gradient-primary text-white px-6 py-3 rounded-full text-body-sm font-semibold text-center press-scale mt-2"
            >
              Open Dashboard
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
