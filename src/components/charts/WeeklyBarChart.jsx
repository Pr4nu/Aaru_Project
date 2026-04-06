import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
} from 'recharts';
import { weeklyBurnRate } from '../../data/mockData';
import { useThemeStore } from '../../store/useStore';

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div className="glass rounded-xl px-4 py-3 shadow-lg">
        <p className="text-label-md text-on-surface-variant">{label}</p>
        <p className="text-headline-sm text-on-surface font-bold">${payload[0].value}</p>
      </div>
    );
  }
  return null;
};

export default function WeeklyBarChart() {
  const theme = useThemeStore((s) => s.theme);
  const isDark = theme === 'dark';

  return (
    <ResponsiveContainer width="100%" height={220}>
      <BarChart data={weeklyBurnRate} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
        <defs>
          <linearGradient id="barGradient" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#4a40e0" />
            <stop offset="100%" stopColor="#9795ff" />
          </linearGradient>
        </defs>
        <CartesianGrid
          strokeDasharray="3 3"
          stroke={isDark ? 'rgba(133,130,255,0.1)' : 'rgba(165,173,198,0.3)'}
          vertical={false}
        />
        <XAxis
          dataKey="week"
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
        <Bar
          dataKey="amount"
          fill="url(#barGradient)"
          radius={[8, 8, 0, 0]}
          barSize={40}
        />
      </BarChart>
    </ResponsiveContainer>
  );
}
