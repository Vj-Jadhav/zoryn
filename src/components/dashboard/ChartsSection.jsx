import React, { useMemo } from 'react';
import { useFinanceStore } from '../../store/useFinanceStore';
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip as LineTooltip, ResponsiveContainer,
  PieChart, Pie, Cell, Tooltip as PieTooltip, Legend
} from 'recharts';
import { motion } from 'framer-motion';

const CATEGORY_COLORS = {
  Food: '#f59e0b',
  Travel: '#3b82f6',
  Bills: '#ef4444',
  Shopping: '#8b5cf6',
  Entertainment: '#ec4899',
  Health: '#10b981',
  Salary: '#10b981', // green for income technically
  Investment: '#0ea5e9',
  Other: '#64748b'
};

const ChartsSection = () => {
  const transactions = useFinanceStore((state) => state.transactions);
  const theme = useFinanceStore((state) => state.theme);

  const { lineData, pieData } = useMemo(() => {
    const monthlyMap = {};
    const expensesByCategory = {};

    transactions.forEach(t => {
      // Line Data
      const dateObj = new Date(t.date);
      const year = dateObj.getFullYear();
      const month = dateObj.toLocaleDateString('en-US', { month: 'short' });
      const key = `${month} ${year}`;
      
      if (!monthlyMap[key]) {
        monthlyMap[key] = { name: month, Income: 0, Expense: 0, _date: dateObj };
      }
      monthlyMap[key][t.type] += t.amount;

      // Pie Data (only Expenses)
      if (t.type === 'Expense') {
        expensesByCategory[t.category] = (expensesByCategory[t.category] || 0) + t.amount;
      }
    });

    const lineDataList = Object.values(monthlyMap).sort((a, b) => a._date - b._date);
    
    const pieDataList = Object.keys(expensesByCategory).map(key => ({
      name: key,
      value: expensesByCategory[key]
    })).sort((a, b) => b.value - a.value);

    return { lineData: lineDataList, pieData: pieDataList };
  }, [transactions]);

  const tooltipBg = theme === 'dark' ? '#12141c' : '#ffffff';
  const tooltipBorder = theme === 'dark' ? '#202432' : '#e2e8f0';
  const tooltipColor = theme === 'dark' ? '#f1f5f9' : '#0f172a';

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
      {/* Line Chart */}
      <motion.div 
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.5 }}
        className="glass-panel p-6 h-[420px]"
      >
        <h3 className="text-lg font-semibold mb-6">Cash Flow Trends</h3>
        <ResponsiveContainer width="100%" height="85%">
          <LineChart data={lineData} margin={{ top: 5, right: 20, bottom: 5, left: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke={theme === 'dark' ? '#202432' : '#e2e8f0'} vertical={false} />
            <XAxis dataKey="name" stroke="#8b8f9e" fontSize={12} tickLine={false} axisLine={false} />
            <YAxis stroke="#8b8f9e" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(val) => `$${val}`} />
            <LineTooltip 
               contentStyle={{ backgroundColor: tooltipBg, border: `1px solid ${tooltipBorder}`, borderRadius: '12px', color: tooltipColor }}
            />
            <Legend wrapperStyle={{ paddingTop: '20px' }}/>
            <Line type="monotone" dataKey="Income" stroke="#34d399" strokeWidth={3} dot={{ r: 4 }} activeDot={{ r: 6 }} />
            <Line type="monotone" dataKey="Expense" stroke="#fb7185" strokeWidth={3} dot={{ r: 4 }} activeDot={{ r: 6 }} />
          </LineChart>
        </ResponsiveContainer>
      </motion.div>

      {/* Pie Chart */}
      <motion.div 
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className="glass-panel p-6 h-[420px]"
      >
        <h3 className="text-lg font-semibold mb-6">Spending Breakdown</h3>
        {pieData.length > 0 ? (
          <ResponsiveContainer width="100%" height="85%">
            <PieChart>
              <Pie
                data={pieData}
                cx="50%"
                cy="50%"
                innerRadius={80}
                outerRadius={110}
                paddingAngle={5}
                dataKey="value"
                stroke="none"
              >
                {pieData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={CATEGORY_COLORS[entry.name] || CATEGORY_COLORS['Other']} />
                ))}
              </Pie>
              <PieTooltip 
                 contentStyle={{ backgroundColor: tooltipBg, border: `1px solid ${tooltipBorder}`, borderRadius: '12px', color: tooltipColor }}
              />
              <Legend layout="horizontal" verticalAlign="bottom" align="center" wrapperStyle={{ paddingTop: '20px' }}/>
            </PieChart>
          </ResponsiveContainer>
        ) : (
          <div className="flex items-center justify-center h-full text-foreground/50">
            No expenses found
          </div>
        )}
      </motion.div>
    </div>
  );
};

export default ChartsSection;
