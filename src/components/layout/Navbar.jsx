import React from 'react';
import { useFinanceStore } from '../../store/useFinanceStore';
import { Wallet, Sun, Moon, Settings, ShieldAlert } from 'lucide-react';

const Navbar = () => {
  const { role, setRole, theme, toggleTheme } = useFinanceStore();

  return (
    <nav className="sticky top-0 z-50 glass-panel border-b border-border/50 rounded-none rounded-b-[1.5rem] px-6 py-4 flex items-center justify-between mb-8">
      <div className="flex items-center gap-3">
        <div className="p-2 bg-accent/10 rounded-xl">
          <Wallet className="w-6 h-6 text-accent" />
        </div>
        <h1 className="text-xl font-bold tracking-tight">FinDash</h1>
        {role === 'Admin' && (
          <span className="ml-2 flex items-center gap-1 bg-amber-500/20 text-amber-500 text-xs px-3 py-1 rounded-full font-bold uppercase tracking-wider">
            <ShieldAlert className="w-3 h-3" />
            Admin Mode Active
          </span>
        )}
      </div>

      <div className="flex items-center gap-4">
        <div className="relative group">
          <select 
            value={role}
            onChange={(e) => setRole(e.target.value)}
            className="appearance-none bg-card border border-border text-sm font-medium rounded-xl pl-4 pr-10 py-2 outline-none focus:ring-2 focus:ring-accent/50 cursor-pointer"
          >
            <option value="Viewer">Viewer</option>
            <option value="Admin">Admin</option>
          </select>
          <Settings className="w-4 h-4 text-foreground/50 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
        </div>
        
        <button 
          onClick={toggleTheme}
          className="p-2 rounded-xl bg-card border border-border hover:bg-border transition-colors outline-none focus:ring-2 focus:ring-accent/50"
          aria-label="Toggle Theme"
        >
          {theme === 'dark' ? <Sun className="w-5 h-5 text-foreground" /> : <Moon className="w-5 h-5 text-foreground" />}
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
