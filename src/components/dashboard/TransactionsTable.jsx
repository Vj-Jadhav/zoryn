import React, { useState } from 'react';
import { useFinanceStore } from '../../store/useFinanceStore';
import { formatCurrency, formatDate } from '../../utils/formatters';
import { Search, Filter, Plus, FileText, ArrowUpDown } from 'lucide-react';
import TransactionModal from './TransactionModal';

const TransactionsTable = () => {
  const { 
    role, 
    searchQuery, setSearchQuery, 
    filterType, setFilterType, 
    sortBy, setSortBy, 
    getFilteredTransactions 
  } = useFinanceStore();
  
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [transactionToEdit, setTransactionToEdit] = useState(null);
  const transactions = getFilteredTransactions();

  return (
    <div className="glass-panel p-6 mb-8">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between mb-6 gap-4">
        <h2 className="text-xl font-bold flex items-center gap-2">
          <FileText className="w-5 h-5 text-accent" />
          Recent Transactions
        </h2>
        
        <div className="flex flex-wrap items-center gap-3">
          {/* Search */}
          <div className="relative">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-foreground/40" />
            <input 
              type="text" 
              placeholder="Search..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-9 pr-4 py-2 rounded-xl bg-card border border-border text-sm outline-none focus:ring-2 focus:ring-accent/50 w-full sm:w-[200px]"
            />
          </div>
          
          {/* Type Filter */}
          <div className="relative">
            <Filter className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-foreground/40 pointer-events-none" />
            <select 
              value={filterType} 
              onChange={(e) => setFilterType(e.target.value)}
              className="appearance-none pl-9 pr-8 py-2 rounded-xl bg-card border border-border text-sm outline-none focus:ring-2 focus:ring-accent/50 cursor-pointer w-full sm:w-[130px]"
            >
              <option value="All">All Types</option>
              <option value="Income">Income</option>
              <option value="Expense">Expense</option>
            </select>
          </div>

          {/* Sort By */}
          <div className="relative">
            <ArrowUpDown className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-foreground/40 pointer-events-none" />
            <select 
              value={sortBy} 
              onChange={(e) => setSortBy(e.target.value)}
              className="appearance-none pl-9 pr-8 py-2 rounded-xl bg-card border border-border text-sm outline-none focus:ring-2 focus:ring-accent/50 cursor-pointer w-full sm:w-[150px]"
            >
              <option value="date-desc">Newest First</option>
              <option value="date-asc">Oldest First</option>
              <option value="amount-desc">Amount (High)</option>
              <option value="amount-asc">Amount (Low)</option>
            </select>
          </div>

          {role === 'Admin' && (
            <button 
              onClick={() => setIsModalOpen(true)}
              className="w-full sm:w-auto bg-accent text-accent-foreground px-4 py-2 rounded-xl hover:bg-accent/90 transition text-sm font-medium flex items-center justify-center gap-2 shadow-lg shadow-accent/20"
            >
              <Plus className="w-4 h-4" />
              Add Transaction
            </button>
          )}
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse whitespace-nowrap">
          <thead>
            <tr className="border-b border-border text-foreground/60 text-sm font-medium">
              <th className="pb-3 px-4 outline-none">Date</th>
              <th className="pb-3 px-4 outline-none">Description</th>
              <th className="pb-3 px-4 outline-none">Category</th>
              <th className="pb-3 px-4 outline-none text-right">Amount</th>
              {role === 'Admin' && <th className="pb-3 px-4 outline-none text-right">Actions</th>}
            </tr>
          </thead>
          <tbody>
            {transactions.length > 0 ? (
              transactions.map((t) => (
                <tr key={t.id} className="border-b border-border/50 last:border-0 hover:bg-card/50 transition-colors">
                  <td className="py-4 px-4 text-sm text-foreground/80">{formatDate(t.date)}</td>
                  <td className="py-4 px-4 text-sm font-medium">{t.description || t.category}</td>
                  <td className="py-4 px-4 text-sm">
                    <span className="bg-border/50 text-foreground/80 px-2.5 py-1 rounded-md text-xs font-medium">
                      {t.category}
                    </span>
                  </td>
                  <td className={`py-4 px-4 text-sm font-bold text-right ${t.type === 'Income' ? 'text-success' : 'text-foreground'}`}>
                    {t.type === 'Income' ? '+' : '-'}{formatCurrency(t.amount)}
                  </td>
                  {role === 'Admin' && (
                    <td className="py-4 px-4 text-sm font-bold text-right space-x-2">
                       <button 
                         onClick={() => { setTransactionToEdit(t); setIsModalOpen(true); }} 
                         className="text-accent hover:underline"
                       >
                         Edit
                       </button>
                       <button 
                         onClick={() => useFinanceStore.getState().deleteTransaction(t.id)} 
                         className="text-danger hover:underline"
                       >
                         Delete
                       </button>
                    </td>
                  )}
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={role === 'Admin' ? "5" : "4"} className="py-8 text-center text-foreground/50">
                  No transactions found matching your criteria.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <TransactionModal 
        isOpen={isModalOpen} 
        onClose={() => { setIsModalOpen(false); setTransactionToEdit(null); }} 
        transactionToEdit={transactionToEdit}
      />
    </div>
  );
};

export default TransactionsTable;
