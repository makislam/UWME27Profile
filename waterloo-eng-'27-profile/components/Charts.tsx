import React from 'react';
import { 
  PieChart, Pie, Cell, Tooltip as RechartsTooltip, Legend, ResponsiveContainer,
  BarChart, Bar, XAxis, YAxis, CartesianGrid,
  AreaChart, Area
} from 'recharts';
import { ChartDataPoint } from '../types';

interface ChartProps {
  data: ChartDataPoint[];
  isDark: boolean;
}

const COLORS = ['#F59E0B', '#FBBF24', '#FCD34D', '#FEF3C7', '#94a3b8'];
const COLORS_DARK = ['#F59E0B', '#FBBF24', '#FCD34D', '#FEF3C7', '#475569'];

export const CustomPieChart: React.FC<ChartProps> = ({ data, isDark }) => {
  const textColor = isDark ? '#f8fafc' : '#0f172a';
  const tooltipBg = isDark ? '#1e293b' : '#ffffff';
  const tooltipBorder = isDark ? '#334155' : '#e2e8f0';

  return (
    <div className="h-[350px] w-full bg-white dark:bg-slate-800/50 rounded-2xl p-4 border border-slate-200 dark:border-slate-700 shadow-sm dark:shadow-none transition-colors duration-300">
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie
            data={data}
            cx="50%"
            cy="50%"
            innerRadius={60}
            outerRadius={100}
            paddingAngle={5}
            dataKey="value"
          >
            {data.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={isDark ? COLORS_DARK[index % COLORS_DARK.length] : COLORS[index % COLORS.length]} />
            ))}
          </Pie>
          <RechartsTooltip 
            contentStyle={{ backgroundColor: tooltipBg, borderColor: tooltipBorder, color: textColor, borderRadius: '8px' }}
            itemStyle={{ color: textColor }}
          />
          <Legend wrapperStyle={{ color: isDark ? '#94a3b8' : '#64748b' }} />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
};

export const CustomBarChart: React.FC<ChartProps> = ({ data, isDark }) => {
  const textColor = isDark ? '#94a3b8' : '#64748b';
  const tooltipBg = isDark ? '#1e293b' : '#ffffff';
  const tooltipBorder = isDark ? '#334155' : '#e2e8f0';
  const gridColor = isDark ? '#334155' : '#e2e8f0';

  return (
    <div className="h-[350px] w-full bg-white dark:bg-slate-800/50 rounded-2xl p-4 border border-slate-200 dark:border-slate-700 shadow-sm dark:shadow-none transition-colors duration-300">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart
          data={data}
          layout="vertical"
          margin={{ top: 5, right: 30, left: 40, bottom: 5 }}
        >
          <CartesianGrid strokeDasharray="3 3" stroke={gridColor} horizontal={false} />
          <XAxis type="number" stroke={textColor} />
          <YAxis dataKey="name" type="category" width={100} stroke={textColor} tick={{fill: textColor}} />
          <RechartsTooltip 
            cursor={{fill: gridColor, opacity: 0.4}}
            contentStyle={{ backgroundColor: tooltipBg, borderColor: tooltipBorder, color: isDark ? '#f8fafc' : '#0f172a', borderRadius: '8px' }}
          />
          <Bar dataKey="value" fill="#F59E0B" radius={[0, 4, 4, 0]} barSize={24} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export const CustomAreaChart: React.FC<ChartProps> = ({ data, isDark }) => {
  const textColor = isDark ? '#94a3b8' : '#64748b';
  const tooltipBg = isDark ? '#1e293b' : '#ffffff';
  const tooltipBorder = isDark ? '#334155' : '#e2e8f0';
  const gridColor = isDark ? '#334155' : '#e2e8f0';

  return (
    <div className="h-[350px] w-full bg-white dark:bg-slate-800/50 rounded-2xl p-4 border border-slate-200 dark:border-slate-700 shadow-sm dark:shadow-none transition-colors duration-300">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart
          data={data}
          margin={{ top: 10, right: 30, left: 0, bottom: 0 }}
        >
          <CartesianGrid strokeDasharray="3 3" stroke={gridColor} vertical={false} />
          <XAxis dataKey="name" stroke={textColor} tick={{fill: textColor}} />
          <YAxis stroke={textColor} tick={{fill: textColor}} />
          <RechartsTooltip 
            contentStyle={{ backgroundColor: tooltipBg, borderColor: tooltipBorder, color: isDark ? '#f8fafc' : '#0f172a', borderRadius: '8px' }}
          />
          <Area type="monotone" dataKey="value" stroke="#F59E0B" fill="#F59E0B" fillOpacity={0.2} />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
};