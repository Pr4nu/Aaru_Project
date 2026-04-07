import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import DashboardLayout from '../components/layout/DashboardLayout';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import { useSettingsStore, useBudgetStore } from '../store/useStore';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.07 } },
};
const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.34, 1.56, 0.64, 1] } },
};

/* ─── Reusable input component ─── */
function Field({ label, value, onChange, type = 'text', prefix, icon, hint, readOnly }) {
  return (
    <div>
      <label className="text-label-md text-on-surface-variant dark:text-dark-on-surface-variant block mb-1.5">
        {label}
      </label>
      <div className="relative flex items-center">
        {prefix && (
          <span className="absolute left-4 text-body-sm text-on-surface-variant dark:text-dark-on-surface-variant pointer-events-none">
            {prefix}
          </span>
        )}
        {icon && (
          <span className="absolute left-3 material-icons-outlined text-on-surface-variant dark:text-dark-on-surface-variant text-lg pointer-events-none">
            {icon}
          </span>
        )}
        <input
          type={type}
          value={value}
          onChange={readOnly ? undefined : (e) => onChange(e.target.value)}
          readOnly={readOnly}
          className={`w-full px-4 py-3 rounded-xl text-body-sm text-on-surface dark:text-dark-on-surface outline-none transition-all
            ${prefix ? 'pl-8' : ''} ${icon ? 'pl-10' : ''}
            ${readOnly
              ? 'surface-low dark:bg-dark-surface-container-low opacity-60 cursor-not-allowed'
              : 'surface-low dark:bg-dark-surface-container-low focus:ring-2 focus:ring-primary/25 focus:bg-surface-container dark:focus:bg-dark-surface-container'
            }`}
        />
      </div>
      {hint && <p className="text-label-sm text-on-surface-variant dark:text-dark-on-surface-variant mt-1">{hint}</p>}
    </div>
  );
}

/* ─── Toast notification ─── */
function Toast({ message, onDismiss }) {
  return (
    <AnimatePresence>
      {message && (
        <motion.div
          initial={{ opacity: 0, y: 40, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 20, scale: 0.95 }}
          className="fixed bottom-8 left-1/2 -translate-x-1/2 z-50 flex items-center gap-3 bg-on-surface dark:bg-dark-surface-container-high text-surface dark:text-dark-on-surface px-6 py-4 rounded-2xl shadow-[var(--shadow-elevated)]"
        >
          <span className="material-icons-outlined text-primary text-xl">check_circle</span>
          <span className="text-body-sm font-medium">{message}</span>
          <button onClick={onDismiss} className="ml-2 opacity-60 hover:opacity-100 transition-opacity">
            <span className="material-icons-outlined text-lg">close</span>
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default function Profile() {
  const { profile, setProfile, currency, setCurrency } = useSettingsStore();
  const {
    totalBudget, totalSpent, remaining, dailyAllowance, semesterFund, scholarshipSavings, updateFinancials,
  } = useBudgetStore();

  /* ─── Local form state — personal info ─── */
  const [personalForm, setPersonalForm] = useState({
    name: profile.name,
    email: profile.email,
    role: profile.role,
    university: profile.university ?? '',
    phone: profile.phone ?? '',
  });

  /* ─── Local form state — financials ─── */
  const [financialForm, setFinancialForm] = useState({
    totalBudget: totalBudget,
    netBalance: totalSpent + remaining,   // derived — just display
    totalSpent: totalSpent,
    remaining: remaining,
    dailyAllowance: dailyAllowance,
    semesterFund: semesterFund,
    scholarshipSavings: scholarshipSavings,
  });

  const [toast, setToast] = useState('');
  const [editSection, setEditSection] = useState(null); // 'personal' | 'financial' | null

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(''), 3500);
  };

  /* ─── Save handlers ─── */
  const savePersonal = () => {
    setProfile(personalForm);
    setEditSection(null);
    showToast('Profile updated successfully!');
  };

  const saveFinancials = () => {
    const budget = parseFloat(financialForm.totalBudget) || 0;
    const spent = parseFloat(financialForm.totalSpent) || 0;
    const rem = parseFloat(financialForm.remaining) || 0;
    updateFinancials({
      totalBudget: budget,
      totalSpent: spent,
      remaining: rem,
      dailyAllowance: parseFloat(financialForm.dailyAllowance) || 0,
      semesterFund: parseFloat(financialForm.semesterFund) || 0,
      scholarshipSavings: parseFloat(financialForm.scholarshipSavings) || 0,
    });
    setEditSection(null);
    showToast('Financial metrics updated!');
  };

  /* ─── Avatar initials ─── */
  const initials = personalForm.name
    .split(' ')
    .map((n) => n[0])
    .join('')
    .toUpperCase()
    .slice(0, 2);

  const isEditing = (section) => editSection === section;

  return (
    <DashboardLayout>
      <motion.div variants={containerVariants} initial="hidden" animate="visible" className="w-full">
        {/* Page header */}
        <motion.div variants={itemVariants} className="mb-8">
          <p className="text-label-lg text-primary tracking-[0.15em] mb-1">ACCOUNT</p>
          <h1 className="text-display-sm text-on-surface dark:text-dark-on-surface">Edit Profile</h1>
          <p className="text-body-md text-on-surface-variant dark:text-dark-on-surface-variant mt-2">
            Update your personal details, bank balance, and financial metrics.
          </p>
        </motion.div>

        {/* Profile hero card */}
        <motion.div variants={itemVariants} className="mb-6">
          <Card variant="gradient">
            <div className="flex items-center gap-6">
              {/* Avatar */}
              <div className="relative shrink-0">
                <div className="w-20 h-20 rounded-2xl bg-white/20 flex items-center justify-center text-white text-2xl font-bold shadow-[var(--shadow-elevated)] backdrop-blur-sm">
                  {initials}
                </div>
                <div className="absolute -bottom-1 -right-1 w-7 h-7 rounded-full bg-white/30 flex items-center justify-center">
                  <span className="material-icons-outlined text-white text-sm">photo_camera</span>
                </div>
              </div>

              <div className="flex-1 min-w-0">
                <h2 className="text-headline-md text-white font-bold">{personalForm.name}</h2>
                <p className="text-body-sm text-white/70">{personalForm.email}</p>
                <div className="flex items-center gap-3 mt-2 flex-wrap">
                  <span className="text-label-sm bg-white/20 text-white px-3 py-1 rounded-full">{personalForm.role}</span>
                  {personalForm.university && (
                    <span className="text-label-sm bg-white/10 text-white/80 px-3 py-1 rounded-full">{personalForm.university}</span>
                  )}
                </div>
              </div>

              <Button
                variant="ghost"
                onClick={() => setEditSection(isEditing('personal') ? null : 'personal')}
                className="shrink-0 !text-white !border-white/30 hover:!bg-white/10"
              >
                <span className="material-icons-outlined text-lg mr-1">{isEditing('personal') ? 'close' : 'edit'}</span>
                {isEditing('personal') ? 'Cancel' : 'Edit'}
              </Button>
            </div>
          </Card>
        </motion.div>

        <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
          {/* ─── Personal Info ─── */}
          <motion.div variants={itemVariants}>
            <Card>
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-3">
                  <span className="material-icons-outlined text-primary-fixed-dim text-xl">person</span>
                  <h3 className="text-headline-sm text-on-surface dark:text-dark-on-surface">Personal Information</h3>
                </div>
                {!isEditing('personal') && (
                  <button
                    onClick={() => setEditSection('personal')}
                    className="flex items-center gap-1.5 text-label-md text-primary hover:text-primary-dim transition-colors press-scale"
                  >
                    <span className="material-icons-outlined text-base">edit</span>
                    Edit
                  </button>
                )}
              </div>

              <div className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <Field
                    label="Full Name"
                    value={personalForm.name}
                    onChange={(v) => setPersonalForm({ ...personalForm, name: v })}
                    icon="badge"
                    readOnly={!isEditing('personal')}
                  />
                  <Field
                    label="Year / Role"
                    value={personalForm.role}
                    onChange={(v) => setPersonalForm({ ...personalForm, role: v })}
                    icon="school"
                    readOnly={!isEditing('personal')}
                  />
                </div>
                <Field
                  label="Email Address"
                  value={personalForm.email}
                  type="email"
                  onChange={(v) => setPersonalForm({ ...personalForm, email: v })}
                  icon="mail"
                  readOnly={!isEditing('personal')}
                />
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <Field
                    label="University"
                    value={personalForm.university}
                    onChange={(v) => setPersonalForm({ ...personalForm, university: v })}
                    icon="location_city"
                    readOnly={!isEditing('personal')}
                  />
                  <Field
                    label="Phone"
                    value={personalForm.phone}
                    type="tel"
                    onChange={(v) => setPersonalForm({ ...personalForm, phone: v })}
                    icon="phone"
                    readOnly={!isEditing('personal')}
                  />
                </div>

                <AnimatePresence>
                  {isEditing('personal') && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="overflow-hidden pt-2 flex gap-3"
                    >
                      <Button variant="primary" onClick={savePersonal} className="flex-1">
                        <span className="material-icons-outlined text-lg mr-1">save</span>
                        Save Changes
                      </Button>
                      <Button variant="ghost" onClick={() => { setEditSection(null); setPersonalForm({ name: profile.name, email: profile.email, role: profile.role, university: profile.university ?? '', phone: profile.phone ?? '' }); }}>
                        Cancel
                      </Button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </Card>
          </motion.div>

          {/* ─── Currency & Preferences ─── */}
          <motion.div variants={itemVariants}>
            <Card>
              <div className="flex items-center gap-3 mb-6">
                <span className="material-icons-outlined text-primary-fixed-dim text-xl">tune</span>
                <h3 className="text-headline-sm text-on-surface dark:text-dark-on-surface">Preferences</h3>
              </div>

              <div className="space-y-5">
                <div>
                  <label className="text-label-md text-on-surface-variant dark:text-dark-on-surface-variant block mb-1.5">
                    Base Currency
                  </label>
                  <select
                    value={currency}
                    onChange={(e) => setCurrency(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl surface-low dark:bg-dark-surface-container-low text-on-surface dark:text-dark-on-surface text-body-sm outline-none focus:ring-2 focus:ring-primary/20 transition-all cursor-pointer"
                  >
                    {['INR', 'USD', 'EUR', 'GBP', 'JPY', 'CAD', 'AUD', 'SGD'].map((c) => (
                      <option key={c} value={c}>{c}</option>
                    ))}
                  </select>
                </div>

                {/* Quick stats summary */}
                <div className="rounded-2xl surface-low dark:bg-dark-surface-container-low p-5 space-y-3">
                  <p className="text-label-lg text-primary mb-3">QUICK SNAPSHOT</p>
                  {[
                    { label: 'Net Balance', value: `₹${(totalSpent + remaining).toLocaleString('en-IN')}`, icon: 'account_balance_wallet', color: 'text-primary' },
                    { label: 'Total Spent', value: `₹${totalSpent.toLocaleString('en-IN')}`, icon: 'payments', color: 'text-on-surface dark:text-dark-on-surface' },
                    { label: 'Scholarship Savings', value: `₹${scholarshipSavings.toLocaleString('en-IN')}`, icon: 'savings', color: 'text-[#00675e]' },
                    { label: 'Semester Fund', value: `₹${semesterFund.toLocaleString('en-IN')}`, icon: 'flight', color: 'text-secondary' },
                  ].map((item) => (
                    <div key={item.label} className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <span className={`material-icons-outlined text-base ${item.color}`}>{item.icon}</span>
                        <span className="text-body-sm text-on-surface-variant dark:text-dark-on-surface-variant">{item.label}</span>
                      </div>
                      <span className={`text-body-sm font-bold ${item.color}`}>{item.value}</span>
                    </div>
                  ))}
                </div>
              </div>
            </Card>
          </motion.div>

          {/* ─── Financial Metrics ─── */}
          <motion.div variants={itemVariants} className="xl:col-span-2">
            <Card>
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-3">
                  <span className="material-icons-outlined text-primary-fixed-dim text-xl">account_balance</span>
                  <div>
                    <h3 className="text-headline-sm text-on-surface dark:text-dark-on-surface">Financial Metrics</h3>
                    <p className="text-body-sm text-on-surface-variant dark:text-dark-on-surface-variant">Update your balances and budget limits</p>
                  </div>
                </div>
                {!isEditing('financial') && (
                  <Button variant="secondary" onClick={() => setEditSection('financial')}>
                    <span className="material-icons-outlined text-lg mr-1">edit</span>
                    Edit Metrics
                  </Button>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                <Field
                  label="Monthly Budget (₹)"
                  value={financialForm.totalBudget}
                  type="number"
                  onChange={(v) => setFinancialForm({ ...financialForm, totalBudget: v })}
                  prefix="₹"
                  hint="Total monthly spending capacity"
                  readOnly={!isEditing('financial')}
                />
                <Field
                  label="Total Spent (₹)"
                  value={financialForm.totalSpent}
                  type="number"
                  onChange={(v) => {
                    const spent = parseFloat(v) || 0;
                    const rem = parseFloat(financialForm.totalBudget) - spent;
                    setFinancialForm({ ...financialForm, totalSpent: v, remaining: rem.toFixed(2) });
                  }}
                  prefix="₹"
                  hint="Will auto-update remaining balance"
                  readOnly={!isEditing('financial')}
                />
                <Field
                  label="Remaining Budget (₹)"
                  value={financialForm.remaining}
                  type="number"
                  onChange={(v) => setFinancialForm({ ...financialForm, remaining: v })}
                  prefix="₹"
                  readOnly={!isEditing('financial')}
                />
                <Field
                  label="Daily Allowance (₹)"
                  value={financialForm.dailyAllowance}
                  type="number"
                  onChange={(v) => setFinancialForm({ ...financialForm, dailyAllowance: v })}
                  prefix="₹"
                  hint="Per-day spending limit"
                  readOnly={!isEditing('financial')}
                />
                <Field
                  label="Semester Abroad Fund (₹)"
                  value={financialForm.semesterFund}
                  type="number"
                  onChange={(v) => setFinancialForm({ ...financialForm, semesterFund: v })}
                  prefix="₹"
                  hint="Long-term savings goal"
                  readOnly={!isEditing('financial')}
                />
                <Field
                  label="Scholarship Savings (₹)"
                  value={financialForm.scholarshipSavings}
                  type="number"
                  onChange={(v) => setFinancialForm({ ...financialForm, scholarshipSavings: v })}
                  prefix="₹"
                  hint="Total scholarship received"
                  readOnly={!isEditing('financial')}
                />
              </div>

              <AnimatePresence>
                {isEditing('financial') && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="overflow-hidden mt-6 pt-6 flex gap-3 flex-wrap"
                    style={{ borderTop: '1px solid color-mix(in srgb, var(--color-outline-variant) 30%, transparent)' }}
                  >
                    <Button variant="primary" onClick={saveFinancials}>
                      <span className="material-icons-outlined text-lg mr-1">save</span>
                      Save Financial Metrics
                    </Button>
                    <Button variant="ghost" onClick={() => {
                      setEditSection(null);
                      setFinancialForm({ totalBudget, totalSpent, remaining, dailyAllowance, semesterFund, scholarshipSavings });
                    }}>
                      Discard Changes
                    </Button>
                  </motion.div>
                )}
              </AnimatePresence>
            </Card>
          </motion.div>
        </div>
      </motion.div>

      {/* Toast notification */}
      <Toast message={toast} onDismiss={() => setToast('')} />
    </DashboardLayout>
  );
}
