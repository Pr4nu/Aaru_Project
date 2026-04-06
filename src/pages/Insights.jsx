import { motion } from 'framer-motion';
import DashboardLayout from '../components/layout/DashboardLayout';
import Card from '../components/ui/Card';
import SpendingTrendChart from '../components/charts/SpendingTrendChart';
import CategoryPieChart from '../components/charts/CategoryPieChart';
import { insightStats, savingSuggestions } from '../data/mockData';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.06 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.34, 1.56, 0.64, 1] } },
};

function StatCard({ icon, label, value, subValue, badge, badgeColor }) {
  return (
    <Card hover>
      <div className="flex items-center gap-3 mb-3">
        <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
          <span className="material-icons-outlined text-primary text-lg">{icon}</span>
        </div>
        <span className="text-label-md text-on-surface-variant dark:text-dark-on-surface-variant">{label}</span>
      </div>
      <p className="text-headline-lg text-on-surface dark:text-dark-on-surface font-bold">{value}</p>
      {subValue && (
        <p className="text-label-sm text-on-surface-variant dark:text-dark-on-surface-variant mt-1">{subValue}</p>
      )}
      {badge && (
        <span
          className="inline-block mt-2 text-label-sm px-3 py-1 rounded-full font-medium"
          style={{ backgroundColor: `${badgeColor}15`, color: badgeColor }}
        >
          {badge}
        </span>
      )}
    </Card>
  );
}

function SuggestionCard({ suggestion }) {
  return (
    <Card className="group" hover>
      <div className="flex items-start gap-4">
        <div
          className="w-11 h-11 rounded-xl flex items-center justify-center shrink-0"
          style={{ backgroundColor: `${suggestion.color}15` }}
        >
          <span className="material-icons-outlined text-xl" style={{ color: suggestion.color }}>
            {suggestion.icon}
          </span>
        </div>
        <div className="flex-1">
          <span
            className="text-label-sm font-bold px-2 py-0.5 rounded-md mb-2 inline-block"
            style={{ backgroundColor: `${suggestion.color}12`, color: suggestion.color }}
          >
            {suggestion.type}
          </span>
          <h4 className="text-body-md font-semibold text-on-surface dark:text-dark-on-surface mb-1">
            {suggestion.title}
          </h4>
          <p className="text-body-sm text-on-surface-variant dark:text-dark-on-surface-variant">
            {suggestion.description}
          </p>
        </div>
      </div>
    </Card>
  );
}

export default function Insights() {
  const { spendingTrend, semesterForecast, topCategory, unusualSpike, scholarScore } = insightStats;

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
          <h1 className="text-display-sm text-on-surface dark:text-dark-on-surface mb-2">Insights</h1>
          <Card variant="gradient" className="mt-4">
            <div className="flex items-center gap-3 mb-2">
              <span className="material-icons-outlined text-white/70 text-xl">auto_awesome</span>
              <h2 className="text-headline-md text-white">Financial Clarity</h2>
            </div>
            <p className="text-body-md text-on-primary/80">
              Your spending velocity has decreased by <span className="font-bold text-white">12%</span> compared to last semester.
            </p>
          </Card>
        </motion.div>

        {/* Stats Grid */}
        <motion.div variants={itemVariants} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
          <StatCard
            icon="trending_down"
            label="Spending Trends"
            value={`₹${spendingTrend.amount.toLocaleString('en-IN')}`}
            badge={`↓ ${Math.abs(spendingTrend.change)}%`}
            badgeColor="#00675e"
          />
          <StatCard
            icon="calendar_today"
            label="Semester Forecast"
            value={`₹${semesterForecast.toLocaleString('en-IN')}`}
            subValue="Estimated end-of-term balance"
          />
          <StatCard
            icon="restaurant"
            label="Top Category"
            value={topCategory.name}
            subValue={`${topCategory.percent}% of total budget`}
          />
        </motion.div>

        {/* Row 2 Stats */}
        <motion.div variants={itemVariants} className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
          <Card hover>
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-xl bg-tertiary/10 flex items-center justify-center">
                <span className="material-icons-outlined text-tertiary text-lg">warning</span>
              </div>
              <span className="text-label-md text-on-surface-variant dark:text-dark-on-surface-variant">Unusual Spike</span>
            </div>
            <p className="text-headline-sm text-on-surface dark:text-dark-on-surface font-bold">{unusualSpike.name}</p>
            <p className="text-label-sm text-tertiary mt-1">+${unusualSpike.amount.toFixed(2)} vs last month</p>
          </Card>

          <Card hover>
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-xl bg-secondary/10 flex items-center justify-center">
                <span className="material-icons-outlined text-secondary text-lg">emoji_events</span>
              </div>
              <span className="text-label-md text-on-surface-variant dark:text-dark-on-surface-variant">Scholar Score</span>
            </div>
            <p className="text-headline-lg text-on-surface dark:text-dark-on-surface font-bold">
              Excellent: {scholarScore.score}
            </p>
            <span className="inline-block mt-2 text-label-sm px-3 py-1 rounded-full font-medium bg-secondary/10 text-secondary">
              Top {scholarScore.percentile}% of users
            </span>
          </Card>
        </motion.div>

        {/* Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          <motion.div variants={itemVariants}>
            <Card>
              <h3 className="text-headline-sm text-on-surface dark:text-dark-on-surface mb-1">Spending Trends</h3>
              <p className="text-body-sm text-on-surface-variant dark:text-dark-on-surface-variant mb-4">
                Current vs previous semester
              </p>
              <SpendingTrendChart />
            </Card>
          </motion.div>
          <motion.div variants={itemVariants}>
            <Card>
              <h3 className="text-headline-sm text-on-surface dark:text-dark-on-surface mb-1">Category Breakdown</h3>
              <p className="text-body-sm text-on-surface-variant dark:text-dark-on-surface-variant mb-4">
                Distribution this semester
              </p>
              <CategoryPieChart />
            </Card>
          </motion.div>
        </div>

        {/* Saving Suggestions */}
        <motion.div variants={itemVariants}>
          <h2 className="text-headline-md text-on-surface dark:text-dark-on-surface mb-4">
            Saving Suggestions
          </h2>
          <div className="space-y-4">
            {savingSuggestions.map((s) => (
              <SuggestionCard key={s.id} suggestion={s} />
            ))}
          </div>
        </motion.div>
      </motion.div>
    </DashboardLayout>
  );
}
