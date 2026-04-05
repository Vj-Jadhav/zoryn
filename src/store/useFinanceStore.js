import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { mockTransactions } from '../data/mockData';

export const useFinanceStore = create(
  persist(
    (set, get) => ({
      transactions: mockTransactions,
      role: 'Viewer', // 'Viewer' or 'Admin'
      theme: 'dark', // 'light' or 'dark'
      searchQuery: '',
      filterType: 'All', // 'All', 'Income', 'Expense'
      sortBy: 'date-desc', // 'date-asc', 'date-desc', 'amount-asc', 'amount-desc'

      addTransaction: (transaction) =>
        set((state) => ({
          transactions: [
            ...state.transactions,
            { ...transaction, id: crypto.randomUUID() },
          ],
        })),

      deleteTransaction: (id) =>
        set((state) => ({
          transactions: state.transactions.filter((t) => t.id !== id),
        })),

      editTransaction: (id, updatedTx) =>
        set((state) => ({
          transactions: state.transactions.map((t) =>
            t.id === id ? { ...t, ...updatedTx } : t
          ),
        })),

      setRole: (role) => set({ role }),
      toggleTheme: () => set((state) => ({ theme: state.theme === 'light' ? 'dark' : 'light' })),
      setSearchQuery: (searchQuery) => set({ searchQuery }),
      setFilterType: (filterType) => set({ filterType }),
      setSortBy: (sortBy) => set({ sortBy }),
      
      // Computed helpers
      getFilteredTransactions: () => {
        const { transactions, searchQuery, filterType, sortBy } = get();
        let result = [...transactions];
        
        if (filterType !== 'All') {
          result = result.filter(t => t.type === filterType);
        }
        
        if (searchQuery) {
          const lowerQ = searchQuery.toLowerCase();
          result = result.filter(t => 
            t.category.toLowerCase().includes(lowerQ) || 
            (t.description && t.description.toLowerCase().includes(lowerQ))
          );
        }
        
        result.sort((a, b) => {
          if (sortBy === 'date-desc') return new Date(b.date) - new Date(a.date);
          if (sortBy === 'date-asc') return new Date(a.date) - new Date(b.date);
          if (sortBy === 'amount-desc') return b.amount - a.amount;
          if (sortBy === 'amount-asc') return a.amount - b.amount;
          return 0;
        });
        
        return result;
      }
    }),
    {
      name: 'finance-dashboard-storage',
    }
  )
);
