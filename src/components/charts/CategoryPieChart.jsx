import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';
import { categoryBreakdown } from '../../data/mockData';

const CustomTooltip = ({ active, payload }) => {
  if (active && payload && payload.length) {
    return (
      <div className="glass rounded-xl px-4 py-3 shadow-lg">
        <p className="text-label-md text-on-surface-variant">{payload[0].name}</p>
        <p className="text-headline-sm text-on-surface font-bold">${payload[0].value}</p>
      </div>
    );
  }
  return null;
};

export default function CategoryPieChart() {
  return (
    <div className="flex flex-col md:flex-row items-center gap-6">
      <ResponsiveContainer width="100%" height={220}>
        <PieChart>
          <Pie
            data={categoryBreakdown}
            cx="50%"
            cy="50%"
            innerRadius={60}
            outerRadius={95}
            paddingAngle={4}
            dataKey="value"
            strokeWidth={0}
          >
            {categoryBreakdown.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={entry.color} />
            ))}
          </Pie>
          <Tooltip content={<CustomTooltip />} />
        </PieChart>
      </ResponsiveContainer>

      <div className="flex flex-col gap-2 min-w-[140px]">
        {categoryBreakdown.map((item) => (
          <div key={item.name} className="flex items-center gap-2">
            <div
              className="w-3 h-3 rounded-full shrink-0"
              style={{ backgroundColor: item.color }}
            />
            <span className="text-label-sm text-on-surface-variant dark:text-dark-on-surface-variant truncate">
              {item.name}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
