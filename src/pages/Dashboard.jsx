import { motion } from 'framer-motion';
import DashboardLayout from '../components/layout/DashboardLayout';
import Card from '../components/ui/Card';
import SpendingLineChart from '../components/charts/SpendingLineChart';
import CategoryPieChart from '../components/charts/CategoryPieChart';
import WeeklyBarChart from '../components/charts/WeeklyBarChart';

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
  {
    label: 'Net Balance',
    value: '₹1,96,064.00',
    icon: 'account_balance_wallet',
    gradient: true,
  },
  {
    label: 'Total Spent',
    value: '₹89,636.00',
    icon: 'payments',
    gradient: false,
  },
  {
    label: 'Remaining Budget',
    value: '₹30,364.00',
    subtitle: '74% Consumed',
    icon: 'trending_down',
    gradient: false,
  },
  {
    label: 'Scholarship Savings',
    value: '₹6,80,000.00',
    icon: 'savings',
    gradient: false,
  },
];

export default function Dashboard() {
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
          <p className="text-label-lg text-primary tracking-[0.15em] mb-1">OCTOBER OVERVIEW</p>
          <h1 className="text-display-sm text-on-surface dark:text-dark-on-surface">
            Financial Flow.
          </h1>
        </motion.div>

        {/* Stats Grid */}
        <motion.div variants={itemVariants} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {stats.map((stat, i) => (
            <Card
              key={stat.label}
              variant={stat.gradient ? 'gradient' : 'card'}
              className="group"
              hover
            >
              <div className="flex items-center gap-3 mb-3">
                <span
                  className={`material-icons-outlined text-xl ${
                    stat.gradient ? 'text-on-primary/70' : 'text-primary-fixed-dim'
                  }`}
                >
                  {stat.icon}
                </span>
                <span
                  className={`text-label-md ${
                    stat.gradient ? 'text-on-primary/70' : 'text-on-surface-variant dark:text-dark-on-surface-variant'
                  }`}
                >
                  {stat.label}
                </span>
              </div>
              <p
                className={`text-headline-lg font-bold ${
                  stat.gradient ? 'text-white' : 'text-on-surface dark:text-dark-on-surface'
                }`}
              >
                {stat.value}
              </p>
              {stat.subtitle && (
                <p className="text-label-sm text-on-surface-variant dark:text-dark-on-surface-variant mt-1">
                  {stat.subtitle}
                </p>
              )}
            </Card>
          ))}
        </motion.div>

        {/* Charts Row */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Spending Velocity — takes 2 cols */}
          <motion.div variants={itemVariants} className="lg:col-span-2">
            <Card>
              <h3 className="text-headline-sm text-on-surface dark:text-dark-on-surface mb-1">
                Spending Velocity
              </h3>
              <p className="text-body-sm text-on-surface-variant dark:text-dark-on-surface-variant mb-4">
                Monthly spending trends over time
              </p>
              <SpendingLineChart />
            </Card>
          </motion.div>

          {/* By Category */}
          <motion.div variants={itemVariants}>
            <Card>
              <h3 className="text-headline-sm text-on-surface dark:text-dark-on-surface mb-1">
                By Category
              </h3>
              <p className="text-body-sm text-on-surface-variant dark:text-dark-on-surface-variant mb-4">
                Where your money goes
              </p>
              <CategoryPieChart />
            </Card>
          </motion.div>
        </div>

        {/* Weekly Burn Rate */}
        <motion.div variants={itemVariants} className="mt-6">
          <Card>
            <div className="flex items-center justify-between mb-1">
              <h3 className="text-headline-sm text-on-surface dark:text-dark-on-surface">
                Weekly Burn Rate
              </h3>
            </div>
            <p className="text-body-sm text-on-surface-variant dark:text-dark-on-surface-variant mb-4">
              Monitoring your day-to-day liquidity
            </p>
            <WeeklyBarChart />
          </Card>
        </motion.div>
      </motion.div>
    </DashboardLayout>
  );
}
