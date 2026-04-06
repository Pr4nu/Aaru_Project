import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import DashboardLayout from '../components/layout/DashboardLayout';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import { useExpenseStore } from '../store/useStore';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.06 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.34, 1.56, 0.64, 1] } },
};

const categoryColors = {
  Food: '#4a40e0',
  Transport: '#00675e',
  Study: '#9795ff',
  Entertainment: '#b80438',
  Subscriptions: '#8885ff',
};

const categoryIcons = {
  Food: 'restaurant',
  Transport: 'directions_car',
  Study: 'menu_book',
  Entertainment: 'movie',
  Subscriptions: 'subscriptions',
};

function ExpenseItem({ expense, onDelete }) {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: 20 }}
      className="surface-card rounded-2xl p-4 flex items-center justify-between group hover:shadow-[var(--shadow-elevated)] transition-all duration-300"
    >
      <div className="flex items-center gap-4">
        <div
          className="w-11 h-11 rounded-xl flex items-center justify-center shrink-0"
          style={{ backgroundColor: `${categoryColors[expense.category] || '#4a40e0'}18` }}
        >
          <span
            className="material-icons-outlined text-xl"
            style={{ color: categoryColors[expense.category] || '#4a40e0' }}
          >
            {expense.icon}
          </span>
        </div>
        <div>
          <p className="text-body-sm font-semibold text-on-surface dark:text-dark-on-surface">
            {expense.name}
          </p>
          <p className="text-label-sm text-on-surface-variant dark:text-dark-on-surface-variant">
            {expense.location}
          </p>
        </div>
      </div>
      <div className="flex items-center gap-4">
        <div className="text-right">
          <p className="text-body-sm font-bold text-on-surface dark:text-dark-on-surface">
            ${Math.abs(expense.amount).toFixed(2)}
          </p>
          <span
            className="text-label-sm px-2 py-0.5 rounded-full"
            style={{
              backgroundColor: `${categoryColors[expense.category] || '#4a40e0'}12`,
              color: categoryColors[expense.category] || '#4a40e0',
            }}
          >
            {expense.category}
          </span>
        </div>
        <button
          onClick={() => onDelete(expense.id)}
          className="opacity-0 group-hover:opacity-100 transition-opacity p-1.5 rounded-lg hover:bg-tertiary/10 press-scale"
          title="Delete expense"
        >
          <span className="material-icons-outlined text-tertiary text-lg">delete_outline</span>
        </button>
      </div>
    </motion.div>
  );
}

function InlineAddExpenseForm() {
  const addExpense = useExpenseStore((s) => s.addExpense);
  const [form, setForm] = useState({
    name: '', location: '', amount: '', category: 'Food',
  });
  const [showForm, setShowForm] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name || !form.amount) return;
    addExpense({
      name: form.name,
      location: form.location || 'Unknown',
      amount: -Math.abs(parseFloat(form.amount)),
      category: form.category,
      date: new Date().toISOString().split('T')[0],
      icon: categoryIcons[form.category] || 'receipt',
    });
    setForm({ name: '', location: '', amount: '', category: 'Food' });
  };

  return (
    <Card className="mb-6">
      <div
        className="flex items-center justify-between cursor-pointer"
        onClick={() => setShowForm(!showForm)}
      >
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl gradient-primary flex items-center justify-center">
            <span className="material-icons-outlined text-white text-lg">add</span>
          </div>
          <div>
            <h3 className="text-headline-sm text-on-surface dark:text-dark-on-surface">
              Add New Expense
            </h3>
            <p className="text-label-sm text-on-surface-variant dark:text-dark-on-surface-variant">
              {showForm ? 'Fill in the details below' : 'Click to expand the form'}
            </p>
          </div>
        </div>
        <span className={`material-icons-outlined text-on-surface-variant transition-transform duration-300 ${showForm ? 'rotate-180' : ''}`}>
          expand_more
        </span>
      </div>

      <AnimatePresence>
        {showForm && (
          <motion.form
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.34, 1.56, 0.64, 1] }}
            onSubmit={handleSubmit}
            className="overflow-hidden"
          >
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mt-6">
              <div>
                <label className="text-label-md text-on-surface-variant dark:text-dark-on-surface-variant block mb-1.5">
                  Expense Name *
                </label>
                <input
                  type="text"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl surface-low dark:bg-dark-surface-container-low text-on-surface dark:text-dark-on-surface text-body-sm outline-none focus:ring-2 focus:ring-primary/20 transition-all"
                  placeholder="e.g., Coffee at Starbucks"
                  required
                />
              </div>
              <div>
                <label className="text-label-md text-on-surface-variant dark:text-dark-on-surface-variant block mb-1.5">
                  Location
                </label>
                <input
                  type="text"
                  value={form.location}
                  onChange={(e) => setForm({ ...form, location: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl surface-low dark:bg-dark-surface-container-low text-on-surface dark:text-dark-on-surface text-body-sm outline-none focus:ring-2 focus:ring-primary/20 transition-all"
                  placeholder="e.g., Campus"
                />
              </div>
              <div>
                <label className="text-label-md text-on-surface-variant dark:text-dark-on-surface-variant block mb-1.5">
                  Amount (₹) *
                </label>
                <input
                  type="number"
                  step="0.01"
                  min="0.01"
                  value={form.amount}
                  onChange={(e) => setForm({ ...form, amount: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl surface-low dark:bg-dark-surface-container-low text-on-surface dark:text-dark-on-surface text-body-sm outline-none focus:ring-2 focus:ring-primary/20 transition-all"
                  placeholder="0.00"
                  required
                />
              </div>
              <div>
                <label className="text-label-md text-on-surface-variant dark:text-dark-on-surface-variant block mb-1.5">
                  Category
                </label>
                <select
                  value={form.category}
                  onChange={(e) => setForm({ ...form, category: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl surface-low dark:bg-dark-surface-container-low text-on-surface dark:text-dark-on-surface text-body-sm outline-none focus:ring-2 focus:ring-primary/20 transition-all cursor-pointer"
                >
                  {Object.keys(categoryColors).map((c) => (
                    <option key={c} value={c}>{c}</option>
                  ))}
                </select>
              </div>
            </div>
            <div className="flex justify-end gap-3 mt-5">
              <Button
                type="button"
                variant="ghost"
                onClick={() => setForm({ name: '', location: '', amount: '', category: 'Food' })}
              >
                Clear
              </Button>
              <Button type="submit" variant="primary">
                <span className="material-icons-outlined text-lg">add_circle</span>
                Add Expense
              </Button>
            </div>
          </motion.form>
        )}
      </AnimatePresence>
    </Card>
  );
}

export default function Expenses() {
  const expenses = useExpenseStore((s) => s.expenses);
  const deleteExpense = useExpenseStore((s) => s.deleteExpense);

  // Group expenses by date
  const grouped = expenses.reduce((acc, exp) => {
    const date = exp.date;
    if (!acc[date]) acc[date] = [];
    acc[date].push(exp);
    return acc;
  }, {});

  const formatDate = (dateStr) => {
    const d = new Date(dateStr + 'T00:00:00');
    const today = new Date();
    const yesterday = new Date(today);
    yesterday.setDate(yesterday.getDate() - 1);

    if (d.toDateString() === today.toDateString()) return `Today, ${d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}`;
    if (d.toDateString() === yesterday.toDateString()) return `Yesterday, ${d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}`;
    return d.toLocaleDateString('en-US', { weekday: 'long', month: 'short', day: 'numeric' });
  };

  const totalSpent = expenses.reduce((sum, e) => sum + Math.abs(e.amount), 0);

  return (
    <DashboardLayout>
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="w-full"
      >
        {/* Header */}
        <motion.div variants={itemVariants} className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-display-sm text-on-surface dark:text-dark-on-surface">
              My Expenses
            </h1>
            <p className="text-body-md text-on-surface-variant dark:text-dark-on-surface-variant mt-1">
              Tracking the flow of academic curiosity and lifestyle.
            </p>
          </div>
          <div className="text-right">
            <p className="text-label-md text-on-surface-variant dark:text-dark-on-surface-variant">Total Spent</p>
            <p className="text-headline-md text-on-surface dark:text-dark-on-surface font-bold">
              ${totalSpent.toFixed(2)}
            </p>
          </div>
        </motion.div>

        {/* Inline Add Form */}
        <motion.div variants={itemVariants}>
          <InlineAddExpenseForm />
        </motion.div>

        <div className="grid grid-cols-1 xl:grid-cols-4 gap-6">
          {/* Transaction List */}
          <div className="xl:col-span-3 space-y-6">
            {Object.entries(grouped).length === 0 ? (
              <Card className="text-center py-12">
                <span className="material-icons-outlined text-5xl text-on-surface-variant/30 mb-4">receipt_long</span>
                <p className="text-headline-sm text-on-surface-variant dark:text-dark-on-surface-variant">
                  No expenses yet
                </p>
                <p className="text-body-sm text-on-surface-variant/60 mt-1">
                  Add your first expense using the form above
                </p>
              </Card>
            ) : (
              Object.entries(grouped)
                .sort(([a], [b]) => new Date(b) - new Date(a))
                .map(([date, items]) => (
                  <motion.div key={date} variants={itemVariants}>
                    <h3 className="text-label-lg text-on-surface-variant dark:text-dark-on-surface-variant mb-3">
                      {formatDate(date)}
                    </h3>
                    <div className="space-y-2">
                      <AnimatePresence>
                        {items.map((exp) => (
                          <ExpenseItem key={exp.id} expense={exp} onDelete={deleteExpense} />
                        ))}
                      </AnimatePresence>
                    </div>
                  </motion.div>
                ))
            )}
          </div>

          {/* Sidebar Cards */}
          <div className="space-y-4">
            <motion.div variants={itemVariants}>
              <Card className="gradient-primary">
                <div className="flex items-center gap-3 mb-3">
                  <span className="material-icons-outlined text-white/70 text-xl">bar_chart</span>
                  <h3 className="text-headline-sm text-white">Weekly Forecast</h3>
                </div>
                <p className="text-body-sm text-on-primary/80">Stay on Track</p>
                <div className="mt-4 flex gap-2">
                  {['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((day, i) => (
                    <div key={i} className="flex-1 text-center">
                      <div
                        className="mx-auto w-full rounded-lg mb-1"
                        style={{
                          height: `${30 + Math.random() * 40}px`,
                          backgroundColor: i < 4 ? 'rgba(255,255,255,0.3)' : 'rgba(255,255,255,0.1)',
                        }}
                      />
                      <span className="text-[0.625rem] text-white/60">{day}</span>
                    </div>
                  ))}
                </div>
              </Card>
            </motion.div>

            <motion.div variants={itemVariants}>
              <Card>
                <div className="flex items-center gap-3 mb-3">
                  <span className="material-icons-outlined text-tertiary text-xl">warning</span>
                  <h3 className="text-headline-sm text-on-surface dark:text-dark-on-surface">
                    Budget Alert
                  </h3>
                </div>
                <p className="text-body-sm text-on-surface-variant dark:text-dark-on-surface-variant">
                  Your "Entertainment" budget is at <span className="font-bold text-tertiary">92%</span>. Maybe skip the second movie this week?
                </p>
                <div className="mt-3 w-full h-2 rounded-full bg-surface-container-high dark:bg-dark-surface-container-high">
                  <div className="h-full rounded-full gradient-overrun" style={{ width: '92%' }} />
                </div>
              </Card>
            </motion.div>

            <motion.div variants={itemVariants}>
              <Card>
                <div className="flex items-center gap-3 mb-3">
                  <span className="material-icons-outlined text-secondary text-xl">info</span>
                  <h3 className="text-headline-sm text-on-surface dark:text-dark-on-surface">
                    Quick Stats
                  </h3>
                </div>
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-body-sm text-on-surface-variant dark:text-dark-on-surface-variant">
                      This month
                    </span>
                    <span className="text-body-sm font-bold text-on-surface dark:text-dark-on-surface">
                      {expenses.length} transactions
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-body-sm text-on-surface-variant dark:text-dark-on-surface-variant">
                      Avg. expense
                    </span>
                    <span className="text-body-sm font-bold text-on-surface dark:text-dark-on-surface">
                      ${expenses.length > 0 ? (totalSpent / expenses.length).toFixed(2) : '0.00'}
                    </span>
                  </div>
                </div>
              </Card>
            </motion.div>
          </div>
        </div>
      </motion.div>
    </DashboardLayout>
  );
}
