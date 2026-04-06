import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
} from 'recharts';
import { spendingTrends } from '../../data/mockData';
import { useThemeStore } from '../../store/useStore';

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div className="glass rounded-xl px-4 py-3 shadow-lg">
        <p className="text-label-md text-on-surface-variant">{label}</p>
        <p className="text-body-sm text-primary font-semibold">Current: ${payload[0]?.value}</p>
        <p className="text-body-sm text-on-surface-variant">Previous: ${payload[1]?.value}</p>
      </div>
    );
  }
  return null;
};

export default function SpendingTrendChart() {
  const theme = useThemeStore((s) => s.theme);
  const isDark = theme === 'dark';

  return (
    <ResponsiveContainer width="100%" height={300}>
      <AreaChart data={spendingTrends} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
        <defs>
          <linearGradient id="trendCurrentGradient" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor="#4a40e0" stopOpacity={0.25} />
            <stop offset="95%" stopColor="#4a40e0" stopOpacity={0} />
          </linearGradient>
          <linearGradient id="trendPreviousGradient" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor="#00675e" stopOpacity={0.15} />
            <stop offset="95%" stopColor="#00675e" stopOpacity={0} />
          </linearGradient>
        </defs>
        <CartesianGrid
          strokeDasharray="3 3"
          stroke={isDark ? 'rgba(133,130,255,0.1)' : 'rgba(165,173,198,0.3)'}
          vertical={false}
        />
        <XAxis
          dataKey="month"
          axisLine={false}
          tickLine={false}
          tick={{ fill: isDark ? '#94a3b8' : '#535b71', fontSize: 12, fontFamily: 'Manrope' }}
        />
        <YAxis
          axisLine={false}
          tickLine={false}
          tick={{ fill: isDark ? '#94a3b8' : '#535b71', fontSize: 12, fontFamily: 'Manrope' }}
          tickFormatter={(v) => `₹${v}`}
        />
        <Tooltip content={<CustomTooltip />} />
        <Area
          type="monotone"
          dataKey="current"
          stroke="#4a40e0"
          strokeWidth={2.5}
          fill="url(#trendCurrentGradient)"
          dot={{ fill: '#4a40e0', r: 3 }}
        />
        <Area
          type="monotone"
          dataKey="previous"
          stroke="#00675e"
          strokeWidth={2}
          strokeDasharray="5 5"
          fill="url(#trendPreviousGradient)"
          dot={false}
        />
      </AreaChart>
    </ResponsiveContainer>
  );
}
