import { motion } from 'framer-motion';
import DashboardLayout from '../components/layout/DashboardLayout';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import ThemeToggle from '../components/ui/ThemeToggle';
import { useSettingsStore, useThemeStore } from '../store/useStore';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.06 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.34, 1.56, 0.64, 1] } },
};

function ToggleSwitch({ checked, onChange }) {
  return (
    <button
      onClick={onChange}
      className={`relative w-12 h-6 rounded-full transition-colors duration-300 press-scale ${
        checked ? 'bg-primary' : 'bg-surface-container-high dark:bg-dark-surface-container-high'
      }`}
    >
      <motion.div
        className="absolute top-0.5 w-5 h-5 rounded-full bg-white shadow-sm"
        animate={{ x: checked ? 24 : 2 }}
        transition={{ type: 'spring', stiffness: 500, damping: 30 }}
      />
    </button>
  );
}

export default function Settings() {
  const { profile, notifications, currency, toggleNotifications, setCurrency } = useSettingsStore();
  const theme = useThemeStore((s) => s.theme);

  return (
    <DashboardLayout>
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="w-full"
      >
        {/* Header */}
        <motion.div variants={itemVariants} className="mb-8">
          <h1 className="text-display-sm text-on-surface dark:text-dark-on-surface mb-2">Settings</h1>
          <p className="text-body-md text-on-surface-variant dark:text-dark-on-surface-variant">
            Customize your financial environment. These settings help refine how you track and interact with your academic budget.
          </p>
        </motion.div>

        {/* Two-column layout for wide screens */}
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
          {/* Left Column */}
          <div className="space-y-6">
            {/* Profile Card */}
            <motion.div variants={itemVariants}>
              <Card>
                <div className="flex items-center gap-5">
                  <div className="w-16 h-16 rounded-2xl gradient-primary flex items-center justify-center text-white text-xl font-bold shadow-[var(--shadow-elevated)]">
                    AR
                  </div>
                  <div className="flex-1">
                    <h2 className="text-headline-md text-on-surface dark:text-dark-on-surface">
                      {profile.name}
                    </h2>
                    <p className="text-body-sm text-on-surface-variant dark:text-dark-on-surface-variant">
                      {profile.email}
                    </p>
                    <p className="text-label-sm text-primary mt-1">{profile.role}</p>
                  </div>
                  <Button variant="secondary">Edit Profile</Button>
                </div>
              </Card>
            </motion.div>

            {/* Premium Upsell */}
            <motion.div variants={itemVariants}>
              <Card variant="gradient">
                <div className="flex items-center gap-3 mb-3">
                  <span className="material-icons-outlined text-white/80 text-xl">workspace_premium</span>
                  <h3 className="text-headline-sm text-white">Fluid Premium</h3>
                </div>
                <p className="text-body-sm text-on-primary/80 mb-4">
                  Unlock advanced multi-currency reports and custom budget categories designed for study-abroad students.
                </p>
                <button className="bg-white/20 hover:bg-white/30 text-white px-6 py-2.5 rounded-full text-body-sm font-semibold press-scale transition-all">
                  Upgrade Now
                </button>
              </Card>
            </motion.div>

            {/* Danger Zone */}
            <motion.div variants={itemVariants}>
              <Card>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-body-md font-medium text-tertiary">Delete Account</p>
                    <p className="text-label-sm text-on-surface-variant dark:text-dark-on-surface-variant">
                      Permanently remove your account and all data.
                    </p>
                  </div>
                  <Button variant="danger">Delete</Button>
                </div>
              </Card>
            </motion.div>
          </div>

          {/* Right Column */}
          <div className="space-y-6">
            {/* App Preferences */}
            <motion.div variants={itemVariants}>
              <Card>
                <div className="flex items-center gap-3 mb-6">
                  <span className="material-icons-outlined text-primary-fixed-dim text-xl">tune</span>
                  <h3 className="text-headline-sm text-on-surface dark:text-dark-on-surface">App Preferences</h3>
                </div>

                <div className="space-y-6">
                  {/* Push Notifications */}
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-body-md font-medium text-on-surface dark:text-dark-on-surface">Push Notifications</p>
                      <p className="text-label-sm text-on-surface-variant dark:text-dark-on-surface-variant">
                        Get alerts for budget limits and daily summaries.
                      </p>
                    </div>
                    <ToggleSwitch checked={notifications} onChange={toggleNotifications} />
                  </div>

                  {/* Base Currency */}
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-body-md font-medium text-on-surface dark:text-dark-on-surface">Base Currency</p>
                      <p className="text-label-sm text-on-surface-variant dark:text-dark-on-surface-variant">
                        Set your primary currency for all summaries.
                      </p>
                    </div>
                    <select
                      value={currency}
                      onChange={(e) => setCurrency(e.target.value)}
                      className="px-4 py-2.5 rounded-xl surface-low dark:bg-dark-surface-container-low text-on-surface dark:text-dark-on-surface text-body-sm outline-none focus:ring-2 focus:ring-primary/20 transition-all cursor-pointer"
                    >
                      {['INR', 'EUR', 'GBP', 'INR', 'JPY', 'CAD', 'AUD'].map((c) => (
                        <option key={c} value={c}>{c}</option>
                      ))}
                    </select>
                  </div>

                  {/* Appearance */}
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-body-md font-medium text-on-surface dark:text-dark-on-surface">Appearance</p>
                      <p className="text-label-sm text-on-surface-variant dark:text-dark-on-surface-variant">
                        Current: {theme === 'dark' ? 'Dark Mode' : 'Light Mode'}
                      </p>
                    </div>
                    <ThemeToggle />
                  </div>
                </div>
              </Card>
            </motion.div>

            {/* Security & Privacy */}
            <motion.div variants={itemVariants}>
              <Card>
                <div className="flex items-center gap-3 mb-6">
                  <span className="material-icons-outlined text-primary-fixed-dim text-xl">security</span>
                  <h3 className="text-headline-sm text-on-surface dark:text-dark-on-surface">Security & Privacy</h3>
                </div>

                <div className="space-y-4">
                  {[
                    { label: 'Change Password', icon: 'lock', desc: 'Update your account password' },
                    { label: 'Two-Factor Authentication', icon: 'verified_user', desc: 'Add an extra layer of security' },
                    { label: 'Privacy Settings', icon: 'visibility_off', desc: 'Manage your data sharing preferences' },
                    { label: 'Export Data', icon: 'download', desc: 'Download all your financial data' },
                  ].map((item) => (
                    <button
                      key={item.label}
                      className="w-full flex items-center justify-between px-4 py-3.5 rounded-xl hover:bg-surface-container-low dark:hover:bg-dark-surface-container-low transition-all press-scale"
                    >
                      <div className="flex items-center gap-4">
                        <span className="material-icons-outlined text-on-surface-variant dark:text-dark-on-surface-variant text-xl">
                          {item.icon}
                        </span>
                        <div className="text-left">
                          <p className="text-body-sm font-medium text-on-surface dark:text-dark-on-surface">{item.label}</p>
                          <p className="text-label-sm text-on-surface-variant dark:text-dark-on-surface-variant">{item.desc}</p>
                        </div>
                      </div>
                      <span className="material-icons-outlined text-on-surface-variant dark:text-dark-on-surface-variant text-xl">
                        chevron_right
                      </span>
                    </button>
                  ))}
                </div>
              </Card>
            </motion.div>
          </div>
        </div>
      </motion.div>
    </DashboardLayout>
  );
}
