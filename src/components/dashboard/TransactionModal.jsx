import React, { useState } from 'react';
import { useFinanceStore } from '../../store/useFinanceStore';
import { categories } from '../../data/mockData';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';

const TransactionModal = ({ isOpen, onClose, transactionToEdit }) => {
  const addTransaction = useFinanceStore((state) => state.addTransaction);
  const editTransaction = useFinanceStore((state) => state.editTransaction);
  
  const [formData, setFormData] = useState({
    date: new Date().toISOString().split('T')[0],
    amount: '',
    type: 'Expense',
    category: categories.Expense[0],
    description: ''
  });

  React.useEffect(() => {
    if (transactionToEdit) {
      setFormData({
        ...transactionToEdit,
        amount: transactionToEdit.amount.toString(),
      });
    } else {
      setFormData({
        date: new Date().toISOString().split('T')[0],
        amount: '',
        type: 'Expense',
        category: categories.Expense[0],
        description: ''
      });
    }
  }, [transactionToEdit, isOpen]);

  if (!isOpen) return null;

  const handleChange = (e) => {
    const { name, value } = e.target;
    if (name === 'type') {
      setFormData({ ...formData, type: value, category: categories[value][0] });
    } else {
      setFormData({ ...formData, [name]: value });
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.amount || !formData.date || !formData.category) return;
    
    if (transactionToEdit) {
      editTransaction(transactionToEdit.id, {
        ...formData,
        amount: parseFloat(formData.amount),
      });
    } else {
      addTransaction({
        ...formData,
        amount: parseFloat(formData.amount),
      });
    }
    onClose();
  };

  const inputClass = "w-full bg-background border border-border rounded-xl px-4 py-2 mt-1 outline-none focus:ring-2 focus:ring-accent/50 text-sm";

  return (
    <AnimatePresence>
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 backdrop-blur-sm p-4"
      >
        <motion.div 
           initial={{ scale: 0.95, opacity: 0, y: 20 }}
           animate={{ scale: 1, opacity: 1, y: 0 }}
           exit={{ scale: 0.95, opacity: 0, y: 20 }}
           className="bg-card w-full max-w-md rounded-3xl p-6 shadow-glow relative border border-border"
        >
          <button onClick={onClose} className="absolute top-6 right-6 p-1 rounded-full hover:bg-border/50 transition duration-200">
            <X className="w-5 h-5 text-foreground/70" />
          </button>
          
          <h2 className="text-xl font-bold mb-6 text-foreground">
            {transactionToEdit ? 'Edit Transaction' : 'Add Transaction'}
          </h2>
          
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-sm font-medium text-foreground/70">Type</label>
                <select name="type" value={formData.type} onChange={handleChange} className={inputClass} required>
                  <option value="Expense">Expense</option>
                  <option value="Income">Income</option>
                </select>
              </div>
              <div>
                <label className="text-sm font-medium text-foreground/70">Category</label>
                <select name="category" value={formData.category} onChange={handleChange} className={inputClass} required>
                  {categories[formData.type].map(c => <option key={c} value={c}>{c}</option>)}
                </select>
              </div>
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-sm font-medium text-foreground/70">Amount ($)</label>
                <input type="number" name="amount" value={formData.amount} onChange={handleChange} min="0" step="0.01" className={inputClass} placeholder="0.00" required />
              </div>
              <div>
                <label className="text-sm font-medium text-foreground/70">Date</label>
                <input type="date" name="date" value={formData.date} onChange={handleChange} className={inputClass} required />
              </div>
            </div>

            <div>
              <label className="text-sm font-medium text-foreground/70">Description (optional)</label>
              <input type="text" name="description" value={formData.description} onChange={handleChange} className={inputClass} placeholder="e.g., Target run" />
            </div>

            <button type="submit" className="w-full bg-accent text-accent-foreground py-3 rounded-xl font-medium hover:bg-accent/90 transition shadow-lg shadow-accent/20 mt-6 pt-3 pb-3">
              Save Transaction
            </button>
          </form>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

export default TransactionModal;
