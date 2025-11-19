import React from 'react';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
  ReferenceArea,
} from 'recharts';
import { YearlyProjection, FinancialInputs } from '../types';
import { formatCurrency, formatNumber } from '../utils/calculations';

interface ResultsChartProps {
  data: YearlyProjection[];
  inputs: FinancialInputs;
  coastReachedAge: number | null;
}

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-white dark:bg-slate-800 p-4 rounded-lg shadow-lg border border-slate-200 dark:border-slate-700 text-sm">
        <p className="font-bold text-slate-900 dark:text-slate-100 mb-2">Age {label}</p>
        {payload.map((entry: any, index: number) => (
          <div key={index} className="flex items-center gap-2 mb-1">
            <div 
              className="w-3 h-3 rounded-full" 
              style={{ backgroundColor: entry.color }}
            />
            <span className="text-slate-600 dark:text-slate-300">
              {entry.name}: 
            </span>
            <span className="font-medium text-slate-900 dark:text-slate-100">
              {formatCurrency(entry.value)}
            </span>
          </div>
        ))}
      </div>
    );
  }
  return null;
};

const ResultsChart: React.FC<ResultsChartProps> = ({ data, inputs, coastReachedAge }) => {
  
  return (
    <div className="h-[400px] w-full">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart
          data={data}
          margin={{
            top: 20,
            right: 30,
            left: 20,
            bottom: 10,
          }}
        >
          <CartesianGrid strokeDasharray="3 3" stroke="#94a3b8" opacity={0.2} />
          <XAxis 
            dataKey="age" 
            stroke="#64748b" 
            label={{ value: 'Age', position: 'insideBottomRight', offset: -5 }} 
          />
          <YAxis 
            stroke="#64748b"
            tickFormatter={(val) => `$${formatNumber(val / 1000)}k`}
            width={80}
          />
          <Tooltip content={<CustomTooltip />} />
          <Legend wrapperStyle={{ paddingTop: '20px' }}/>

          {/* Coast Zone Highlight: From when Coast is reached until Retirement */}
          {coastReachedAge && (
             <ReferenceArea 
                x1={coastReachedAge} 
                x2={inputs.retirementAge} 
                strokeOpacity={0}
                fill="#8b5cf6" 
                fillOpacity={0.1} 
              />
          )}

          <Line
            type="monotone"
            dataKey="netWorth"
            name="Projected Net Worth"
            stroke="#2563eb"
            strokeWidth={3}
            dot={false}
            activeDot={{ r: 6 }}
          />
          <Line
            type="monotone"
            dataKey="coastThreshold"
            name="Coast Threshold"
            stroke="#7c3aed"
            strokeWidth={2}
            strokeDasharray="5 5"
            dot={false}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
};

export default ResultsChart;
