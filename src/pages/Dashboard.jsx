import { motion } from 'framer-motion';
import DashboardLayout from '../components/layout/DashboardLayout';
import Card from '../components/ui/Card';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.08 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.34, 1.56, 0.64, 1] },
  },
};

const stats = [
  { label: 'Net Balance', value: '₹1,96,064.00', icon: 'account_balance_wallet', gradient: true },
  { label: 'Total Spent', value: '₹89,636.00', icon: 'payments', gradient: false },
  { label: 'Remaining Budget', value: '₹30,364.00', subtitle: '74% Consumed', icon: 'trending_down', gradient: false },
  { label: 'Scholarship Savings', value: '₹6,80,000.00', icon: 'savings', gradient: false },
];

const recentTransactions = [
  { id: 1, title: 'Cafeteria Lunch', category: 'Food', amount: -320, date: 'Today, 1:15 PM', icon: 'restaurant', color: '#FF6B6B' },
  { id: 2, title: 'Tuition Instalment', category: 'Education', amount: -25600, date: 'Yesterday', icon: 'school', color: '#4a40e0' },
  { id: 3, title: 'Scholarship Credit', category: 'Income', amount: 68000, date: 'Oct 1', icon: 'savings', color: '#00675e' },
  { id: 4, title: 'Metro Card Recharge', category: 'Transport', amount: -500, date: 'Sep 30', icon: 'directions_transit', color: '#9795ff' },
  { id: 5, title: 'Textbooks', category: 'Education', amount: -1240, date: 'Sep 28', icon: 'menu_book', color: '#4a40e0' },
  { id: 6, title: 'Hostel Mess Fee', category: 'Food', amount: -3200, date: 'Sep 25', icon: 'dining', color: '#FF6B6B' },
];

const categoryBreakdown = [
  { name: 'Education', spent: 28000, budget: 35000, color: '#4a40e0', icon: 'school' },
  { name: 'Food & Dining', spent: 9800, budget: 12000, color: '#FF6B6B', icon: 'restaurant' },
  { name: 'Transport', spent: 2100, budget: 3000, color: '#9795ff', icon: 'directions_transit' },
  { name: 'Entertainment', spent: 1540, budget: 2000, color: '#b80438', icon: 'theaters' },
  { name: 'Health', spent: 800, budget: 1500, color: '#00675e', icon: 'medical_services' },
];

const weeklyData = [
  { day: 'Mon', amount: 1200 },
  { day: 'Tue', amount: 3400 },
  { day: 'Wed', amount: 800 },
  { day: 'Thu', amount: 2200 },
  { day: 'Fri', amount: 4100 },
  { day: 'Sat', amount: 1600 },
  { day: 'Sun', amount: 950 },
];
const maxWeekly = Math.max(...weeklyData.map((d) => d.amount));

export default function Dashboard() {
  return (
    <DashboardLayout>
      <motion.div variants={containerVariants} initial="hidden" animate="visible" className="w-full">
        {/* Header */}
        <motion.div variants={itemVariants} className="mb-8">
          <p className="text-label-lg text-primary tracking-[0.15em] mb-1">OCTOBER OVERVIEW</p>
          <h1 className="text-display-sm text-on-surface dark:text-dark-on-surface">Financial Flow.</h1>
        </motion.div>

        {/* Stats Grid */}
        <motion.div variants={itemVariants} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {stats.map((stat) => (
            <Card key={stat.label} variant={stat.gradient ? 'gradient' : 'card'} className="group" hover>
              <div className="flex items-center gap-3 mb-3">
                <span className={`material-icons-outlined text-xl ${stat.gradient ? 'text-on-primary/70' : 'text-primary-fixed-dim'}`}>
                  {stat.icon}
                </span>
                <span className={`text-label-md ${stat.gradient ? 'text-on-primary/70' : 'text-on-surface-variant dark:text-dark-on-surface-variant'}`}>
                  {stat.label}
                </span>
              </div>
              <p className={`text-headline-lg font-bold ${stat.gradient ? 'text-white' : 'text-on-surface dark:text-dark-on-surface'}`}>
                {stat.value}
              </p>
              {stat.subtitle && (
                <p className="text-label-sm text-on-surface-variant dark:text-dark-on-surface-variant mt-1">{stat.subtitle}</p>
              )}
            </Card>
          ))}
        </motion.div>

        {/* Main content row */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
          {/* Recent Transactions */}
          <motion.div variants={itemVariants} className="lg:col-span-2">
            <Card>
              <h3 className="text-headline-sm text-on-surface dark:text-dark-on-surface mb-1">Recent Transactions</h3>
              <p className="text-body-sm text-on-surface-variant dark:text-dark-on-surface-variant mb-5">Latest activity on your account</p>
              <div className="space-y-1">
                {recentTransactions.map((tx) => (
                  <motion.div
                    key={tx.id}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.3 }}
                    className="flex items-center gap-4 py-3 px-3 rounded-xl hover:bg-surface-container-low dark:hover:bg-dark-surface-container-low transition-colors group"
                  >
                    <div
                      className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
                      style={{ backgroundColor: `${tx.color}18` }}
                    >
                      <span className="material-icons-outlined text-lg" style={{ color: tx.color }}>{tx.icon}</span>
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-body-sm font-semibold text-on-surface dark:text-dark-on-surface truncate">{tx.title}</p>
                      <p className="text-label-sm text-on-surface-variant dark:text-dark-on-surface-variant">{tx.date}</p>
                    </div>
                    <div className="text-right shrink-0">
                      <p className={`text-body-sm font-bold ${tx.amount > 0 ? 'text-[#00675e]' : 'text-on-surface dark:text-dark-on-surface'}`}>
                        {tx.amount > 0 ? '+' : ''}₹{Math.abs(tx.amount).toLocaleString('en-IN')}
                      </p>
                      <p className="text-label-sm text-on-surface-variant dark:text-dark-on-surface-variant">{tx.category}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </Card>
          </motion.div>

          {/* Category Breakdown */}
          <motion.div variants={itemVariants}>
            <Card className="h-full">
              <h3 className="text-headline-sm text-on-surface dark:text-dark-on-surface mb-1">By Category</h3>
              <p className="text-body-sm text-on-surface-variant dark:text-dark-on-surface-variant mb-5">Where your money goes</p>
              <div className="space-y-4">
                {categoryBreakdown.map((cat) => {
                  const pct = Math.round((cat.spent / cat.budget) * 100);
                  return (
                    <div key={cat.name}>
                      <div className="flex items-center justify-between mb-1.5">
                        <div className="flex items-center gap-2">
                          <span className="material-icons-outlined text-sm" style={{ color: cat.color }}>{cat.icon}</span>
                          <span className="text-label-md text-on-surface dark:text-dark-on-surface">{cat.name}</span>
                        </div>
                        <span className="text-label-sm font-semibold text-on-surface-variant dark:text-dark-on-surface-variant">{pct}%</span>
                      </div>
                      <div className="h-1.5 rounded-full bg-surface-container-high dark:bg-dark-surface-container-high overflow-hidden">
                        <motion.div
                          className="h-full rounded-full"
                          style={{ backgroundColor: cat.color }}
                          initial={{ width: 0 }}
                          animate={{ width: `${pct}%` }}
                          transition={{ duration: 0.8, delay: 0.2, ease: 'easeOut' }}
                        />
                      </div>
                      <p className="text-label-sm text-on-surface-variant dark:text-dark-on-surface-variant mt-1">
                        ₹{cat.spent.toLocaleString('en-IN')} / ₹{cat.budget.toLocaleString('en-IN')}
                      </p>
                    </div>
                  );
                })}
              </div>
            </Card>
          </motion.div>
        </div>

        {/* Weekly Burn Rate */}
        <motion.div variants={itemVariants}>
          <Card>
            <h3 className="text-headline-sm text-on-surface dark:text-dark-on-surface mb-1">Weekly Burn Rate</h3>
            <p className="text-body-sm text-on-surface-variant dark:text-dark-on-surface-variant mb-5">Monitoring your day-to-day liquidity</p>
            <div className="grid grid-cols-7 gap-3">
              {weeklyData.map((d, i) => (
                <motion.div
                  key={d.day}
                  className="flex flex-col items-center gap-2"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.06 }}
                >
                  <span className="text-label-sm font-semibold text-on-surface dark:text-dark-on-surface">
                    ₹{(d.amount / 1000).toFixed(1)}k
                  </span>
                  <div className="w-full h-2 rounded-full bg-surface-container-high dark:bg-dark-surface-container-high overflow-hidden">
                    <motion.div
                      className="h-full rounded-full"
                      style={{ backgroundColor: 'var(--color-primary)', opacity: 0.15 + 0.85 * (d.amount / maxWeekly) }}
                      initial={{ width: 0 }}
                      animate={{ width: `${(d.amount / maxWeekly) * 100}%` }}
                      transition={{ duration: 0.7, delay: 0.3 + i * 0.06, ease: 'easeOut' }}
                    />
                  </div>
                  <span className="text-label-sm text-on-surface-variant dark:text-dark-on-surface-variant">{d.day}</span>
                </motion.div>
              ))}
            </div>
          </Card>
        </motion.div>
      </motion.div>
    </DashboardLayout>
  );
}
