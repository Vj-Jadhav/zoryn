import React, { useEffect } from 'react';
import { useFinanceStore } from './store/useFinanceStore';
import Navbar from './components/layout/Navbar';
import SummaryCards from './components/dashboard/SummaryCards';
import ChartsSection from './components/dashboard/ChartsSection';
import Insights from './components/dashboard/Insights';
import TransactionsTable from './components/dashboard/TransactionsTable';

function App() {
  const theme = useFinanceStore((state) => state.theme);

  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [theme]);

  return (
    <div className="min-h-screen bg-background text-foreground transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12">
        <Navbar />
        <main>
          <SummaryCards />
          <ChartsSection />
          <Insights />
          <TransactionsTable />
        </main>
      </div>
    </div>
  );
}

export default App;
