import React, { useMemo } from 'react';
import { useFinanceStore } from '../../store/useFinanceStore';
import { formatCurrency } from '../../utils/formatters';
import { motion } from 'framer-motion';
import { TrendingUp, TrendingDown, DollarSign } from 'lucide-react';

const SummaryCards = () => {
  const transactions = useFinanceStore((state) => state.transactions);

  const { income, expense, balance } = useMemo(() => {
    let income = 0;
    let expense = 0;
    transactions.forEach(t => {
      if (t.type === 'Income') income += t.amount;
      if (t.type === 'Expense') expense += t.amount;
    });
    return { income, expense, balance: income - expense };
  }, [transactions]);

  const cards = [
    { 
      title: 'Total Balance', 
      amount: balance, 
      icon: DollarSign, 
      color: 'text-accent', 
      bg: 'bg-accent/10',
      delay: 0.1 
    },
    { 
      title: 'Total Income', 
      amount: income, 
      icon: TrendingUp, 
      color: 'text-success', 
      bg: 'bg-success/10',
      delay: 0.2 
    },
    { 
      title: 'Total Expenses', 
      amount: expense, 
      icon: TrendingDown, 
      color: 'text-danger', 
      bg: 'bg-danger/10',
      delay: 0.3 
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
      {cards.map((card, idx) => (
        <motion.div
          key={card.title}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: card.delay }}
          className="glass-panel p-6"
        >
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-medium text-foreground/60">{card.title}</h3>
            <div className={`p-2 rounded-xl ${card.bg}`}>
              <card.icon className={`w-5 h-5 ${card.color}`} />
            </div>
          </div>
          <div className="metric-value">
            {formatCurrency(card.amount)}
          </div>
        </motion.div>
      ))}
    </div>
  );
};

export default SummaryCards;
