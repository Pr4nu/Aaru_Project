import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import DashboardLayout from '../components/layout/DashboardLayout';
import Card from '../components/ui/Card';
import ProgressBar from '../components/ui/ProgressBar';
import Button from '../components/ui/Button';
import { useBudgetStore } from '../store/useStore';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.06 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.34, 1.56, 0.64, 1] } },
};

function CategoryCard({ category, onUpdateBudget }) {
  const [editing, setEditing] = useState(false);
  const [newBudget, setNewBudget] = useState(category.budget);
  const percentage = Math.round((category.spent / category.budget) * 100);
  const isOver = category.spent > category.budget;

  const statusText = isOver
    ? `You've exceeded this budget by ₹${(category.spent - category.budget).toFixed(2)}`
    : percentage >= 90
    ? 'Approaching limit. Consider slowing down.'
    : percentage >= 60
    ? `Safe to spend ₹${(category.budget - category.spent).toFixed(0)} more this month.`
    : 'Well within limits. Good job, scholar.';

  const handleSave = () => {
    onUpdateBudget(category.name, parseFloat(newBudget));
    setEditing(false);
  };

  return (
    <Card className="group" hover>
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-3">
          <div
            className="w-10 h-10 rounded-xl flex items-center justify-center"
            style={{ backgroundColor: `${category.color}18` }}
          >
            <span className="material-icons-outlined text-lg" style={{ color: category.color }}>
              {category.icon}
            </span>
          </div>
          <h3 className="text-body-md font-semibold text-on-surface dark:text-dark-on-surface">
            {category.name}
          </h3>
        </div>
        <div className="flex items-center gap-2">
          <span
            className={`text-label-md font-bold ${
              isOver ? 'text-tertiary' : percentage >= 90 ? 'text-error' : 'text-on-surface dark:text-dark-on-surface'
            }`}
          >
            {percentage}%
          </span>
          <button
            onClick={() => { setEditing(!editing); setNewBudget(category.budget); }}
            className="opacity-0 group-hover:opacity-100 transition-opacity p-1 rounded-lg hover:bg-primary/10 press-scale"
            title="Edit budget"
          >
            <span className="material-icons-outlined text-primary text-sm">edit</span>
          </button>
        </div>
      </div>

      <div className="flex items-center justify-between mb-2">
        <span className="text-body-sm text-on-surface-variant dark:text-dark-on-surface-variant">
          ${category.spent} / ${category.budget}
        </span>
      </div>

      <ProgressBar value={category.spent} max={category.budget} color={category.color} />

      <p className={`text-label-sm mt-3 ${isOver ? 'text-tertiary' : 'text-on-surface-variant dark:text-dark-on-surface-variant'}`}>
        {statusText}
      </p>

      {/* Inline Edit */}
      <AnimatePresence>
        {editing && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden mt-4 pt-4"
            style={{ borderTop: '1px solid var(--color-outline-variant)15' }}
          >
            <label className="text-label-md text-on-surface-variant dark:text-dark-on-surface-variant block mb-1.5">
              New budget for {category.name}
            </label>
            <div className="flex gap-3">
              <input
                type="number"
                step="10"
                min="0"
                value={newBudget}
                onChange={(e) => setNewBudget(e.target.value)}
                className="flex-1 px-4 py-2.5 rounded-xl surface-low dark:bg-dark-surface-container-low text-on-surface dark:text-dark-on-surface text-body-sm outline-none focus:ring-2 focus:ring-primary/20 transition-all"
              />
              <Button variant="primary" onClick={handleSave}>Save</Button>
              <Button variant="ghost" onClick={() => setEditing(false)}>Cancel</Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </Card>
  );
}

function AddCategoryModal({ isOpen, onClose, onAdd }) {
  const [form, setForm] = useState({ name: '', budget: '', icon: 'category' });
  const colors = ['#4a40e0', '#00675e', '#9795ff', '#b80438', '#7ae7d8', '#8885ff'];

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name || !form.budget) return;
    onAdd({
      name: form.name,
      spent: 0,
      budget: parseFloat(form.budget),
      icon: form.icon || 'category',
      color: colors[Math.floor(Math.random() * colors.length)],
    });
    setForm({ name: '', budget: '', icon: 'category' });
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          onClick={onClose}
        >
          <div className="absolute inset-0 bg-on-surface/20 dark:bg-dark-surface/60 backdrop-blur-sm" />
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            className="surface-card rounded-3xl p-8 w-full max-w-md relative z-10"
            onClick={(e) => e.stopPropagation()}
          >
            <h2 className="text-headline-md text-on-surface dark:text-dark-on-surface mb-6">
              Add Budget Category
            </h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="text-label-md text-on-surface-variant dark:text-dark-on-surface-variant block mb-1.5">Category Name *</label>
                <input
                  type="text"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl surface-low dark:bg-dark-surface-container-low text-on-surface dark:text-dark-on-surface text-body-sm outline-none focus:ring-2 focus:ring-primary/20 transition-all"
                  placeholder="e.g., Gym & Fitness"
                  required
                />
              </div>
              <div>
                <label className="text-label-md text-on-surface-variant dark:text-dark-on-surface-variant block mb-1.5">Monthly Budget (₹) *</label>
                <input
                  type="number"
                  step="10"
                  min="1"
                  value={form.budget}
                  onChange={(e) => setForm({ ...form, budget: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl surface-low dark:bg-dark-surface-container-low text-on-surface dark:text-dark-on-surface text-body-sm outline-none focus:ring-2 focus:ring-primary/20 transition-all"
                  placeholder="100"
                  required
                />
              </div>
              <div>
                <label className="text-label-md text-on-surface-variant dark:text-dark-on-surface-variant block mb-1.5">Icon name</label>
                <input
                  type="text"
                  value={form.icon}
                  onChange={(e) => setForm({ ...form, icon: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl surface-low dark:bg-dark-surface-container-low text-on-surface dark:text-dark-on-surface text-body-sm outline-none focus:ring-2 focus:ring-primary/20 transition-all"
                  placeholder="e.g., fitness_center"
                />
              </div>
              <div className="flex gap-3 pt-2">
                <Button type="button" variant="secondary" className="flex-1" onClick={onClose}>Cancel</Button>
                <Button type="submit" variant="primary" className="flex-1">Add Category</Button>
              </div>
            </form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default function Budget() {
  const { totalSpent, remaining, dailyAllowance, semesterFund, categories, adjustments } = useBudgetStore();
  const store = useBudgetStore();
  const [showAddCategory, setShowAddCategory] = useState(false);

  const handleUpdateBudget = (categoryName, newBudget) => {
    useBudgetStore.setState((state) => ({
      categories: state.categories.map((c) =>
        c.name === categoryName ? { ...c, budget: newBudget } : c
      ),
    }));
  };

  const handleAddCategory = (newCat) => {
    useBudgetStore.setState((state) => ({
      categories: [...state.categories, newCat],
    }));
  };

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
          <p className="text-label-lg text-primary tracking-[0.15em] mb-1">ACADEMIC YEAR 2024</p>
          <h1 className="text-display-sm text-on-surface dark:text-dark-on-surface">
            Monthly Budget
          </h1>
        </motion.div>

        {/* Overview Cards */}
        <motion.div variants={itemVariants} className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4 mb-8">
          <Card variant="gradient">
            <p className="text-label-md text-on-primary/70 mb-1">Total Monthly Capacity</p>
            <p className="text-headline-lg text-white font-bold">${(totalSpent + remaining).toFixed(2)}</p>
          </Card>
          <Card>
            <p className="text-label-md text-on-surface-variant dark:text-dark-on-surface-variant mb-1">Spent</p>
            <p className="text-headline-lg text-on-surface dark:text-dark-on-surface font-bold">${totalSpent.toFixed(2)}</p>
          </Card>
          <Card>
            <p className="text-label-md text-on-surface-variant dark:text-dark-on-surface-variant mb-1">Remaining</p>
            <p className="text-headline-lg text-secondary font-bold">${remaining.toFixed(2)}</p>
          </Card>
          <Card>
            <div className="flex items-center gap-2 mb-1">
              <span className="material-icons-outlined text-primary-fixed-dim text-sm">schedule</span>
              <p className="text-label-md text-on-surface-variant dark:text-dark-on-surface-variant">Daily Allowance</p>
            </div>
            <p className="text-headline-lg text-on-surface dark:text-dark-on-surface font-bold">${dailyAllowance} / day</p>
          </Card>
        </motion.div>

        {/* Semester Fund */}
        <motion.div variants={itemVariants} className="mb-8">
          <Card className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-2xl bg-secondary/10 flex items-center justify-center">
                <span className="material-icons-outlined text-secondary text-2xl">flight</span>
              </div>
              <div>
                <p className="text-body-md font-semibold text-on-surface dark:text-dark-on-surface">Semester Abroad Fund</p>
                <p className="text-label-sm text-on-surface-variant dark:text-dark-on-surface-variant">Long-term savings goal</p>
              </div>
            </div>
            <p className="text-headline-md text-secondary font-bold">${semesterFund.toLocaleString('en-IN')}</p>
          </Card>
        </motion.div>

        {/* Categories */}
        <motion.div variants={itemVariants} className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-headline-md text-on-surface dark:text-dark-on-surface">Categories</h2>
            <Button variant="secondary" onClick={() => setShowAddCategory(true)}>
              <span className="material-icons-outlined text-lg">add</span>
              New Category
            </Button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
            {categories.map((cat) => (
              <CategoryCard key={cat.name} category={cat} onUpdateBudget={handleUpdateBudget} />
            ))}
          </div>
        </motion.div>

        {/* Budget Adjustments */}
        <motion.div variants={itemVariants}>
          <h2 className="text-headline-md text-on-surface dark:text-dark-on-surface mb-4">
            Budget Adjustments
          </h2>
          <div className="space-y-3">
            {adjustments.map((adj) => (
              <Card key={adj.id} className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-xl surface-container dark:bg-dark-surface-container-high flex items-center justify-center">
                    <span className="material-icons-outlined text-primary-fixed-dim text-lg">
                      {adj.type === 'AI Recommendation' ? 'auto_awesome' : adj.type === 'Recurring Task' ? 'loop' : 'tune'}
                    </span>
                  </div>
                  <div>
                    <p className="text-body-sm font-semibold text-on-surface dark:text-dark-on-surface">
                      {adj.title}
                    </p>
                    <p className="text-label-sm text-on-surface-variant dark:text-dark-on-surface-variant">
                      {adj.date} • {adj.type}
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  <p className={`text-body-sm font-bold ${
                    adj.amount.startsWith('+') ? 'text-secondary' : adj.amount.startsWith('-') ? 'text-tertiary' : 'text-primary'
                  }`}>
                    {adj.amount}
                  </p>
                  {adj.detail && (
                    <p className="text-label-sm text-on-surface-variant dark:text-dark-on-surface-variant">{adj.detail}</p>
                  )}
                </div>
              </Card>
            ))}
          </div>
        </motion.div>
      </motion.div>

      <AddCategoryModal
        isOpen={showAddCategory}
        onClose={() => setShowAddCategory(false)}
        onAdd={handleAddCategory}
      />
    </DashboardLayout>
  );
}
