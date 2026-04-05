import React, { useMemo } from 'react';
import { useFinanceStore } from '../../store/useFinanceStore';
import { formatCurrency } from '../../utils/formatters';
import { motion } from 'framer-motion';
import { Award, Target, PiggyBank } from 'lucide-react';

const Insights = () => {
  const transactions = useFinanceStore((state) => state.transactions);

  const insights = useMemo(() => {
    let income = 0;
    let expense = 0;
    const categoryTotals = {};

    transactions.forEach(t => {
      if (t.type === 'Income') income += t.amount;
      if (t.type === 'Expense') {
        expense += t.amount;
        categoryTotals[t.category] = (categoryTotals[t.category] || 0) + t.amount;
      }
    });

    const savings = income - expense;
    const savingsRate = income > 0 ? ((savings / income) * 100).toFixed(1) : 0;
    
    let highestCat = 'N/A';
    let highestCatVal = 0;
    for (const [cat, val] of Object.entries(categoryTotals)) {
      if (val > highestCatVal) {
        highestCatVal = val;
        highestCat = cat;
      }
    }

    return [
      {
        id: 1,
        title: 'Highest Spending',
        value: highestCat,
        subValue: formatCurrency(highestCatVal),
        icon: Target,
        iconColor: 'tracking-tight text-rose-500',
        bg: 'bg-rose-500/10'
      },
      {
        id: 2,
        title: 'Savings Rate',
        value: `${savingsRate}%`,
        subValue: 'Of total income',
        icon: PiggyBank,
        iconColor: 'tracking-tight text-indigo-500',
        bg: 'bg-indigo-500/10'
      },
      {
        id: 3,
        title: 'Total Savings',
        value: formatCurrency(savings),
        subValue: savings > 0 ? 'On track!' : 'Needs attention',
        icon: Award,
        iconColor: 'tracking-tight text-emerald-500',
        bg: 'bg-emerald-500/10'
      }
    ];
  }, [transactions]);

  return (
    <div className="mb-8">
      <h2 className="text-xl font-bold mb-4 ml-2">Key Insights</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {insights.map((insight, idx) => (
          <motion.div
            key={insight.id}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.3, delay: idx * 0.1 }}
            className="p-5 rounded-3xl bg-card/50 backdrop-blur-md border border-border shadow-card flex items-center gap-4"
          >
            <div className={`p-4 rounded-2xl ${insight.bg}`}>
              <insight.icon className={`w-8 h-8 ${insight.iconColor.split(' ').pop()}`} />
            </div>
            <div>
              <p className="text-sm text-foreground/60 font-medium mb-1">{insight.title}</p>
              <h4 className="text-xl font-bold">{insight.value}</h4>
              <p className="text-xs text-foreground/40 mt-1">{insight.subValue}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default Insights;
