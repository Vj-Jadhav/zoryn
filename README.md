# Modern Finance Dashboard UI

A beautifully designed, responsive, component-based Finance Dashboard built with React, Vite, customized Tailwind CSS (v4), and Zustand for lightweight but powerful state management.

## 🚀 Features Implemented

- **Dashboard Overview with Summary Cards:** At-a-glance metrics calculating Total Balance, Total Income, and Total Expenses dynamically based on loaded transactions.
- **Time Based Visualization:** Smooth, interactive Recharts-powered Line Graph comparing Income against Expenses month over month.
- **Categorical Visualization:** Detailed Pie Chart breaking down expenses visually by category to easily spot spending patterns.
- **Transaction List with Details:** A clean, responsive data table rendering all historical data, categories, and financial indicators.
- **Transaction Filtering:** Dropdowns allowing you to natively filter results directly by Income or Expense.
- **Transaction Sorting & Search:** Dynamic text-based search functioning across categories/descriptions, tied together with ascending/descending sorting logic.
- **Role Based UI (Viewer and Admin):** Built-in dropdown role-simulator.
  - *Viewer:* Restricted to purely viewing the dashboard parameters.
  - *Admin:* Granted access to manipulate the store (Add, Edit, and Delete transactions), unlocking a custom Action Column and Modal Forms.
- **Insights Section:** Automated AI-like insights that automatically assess and point out your Highest Spending Category, Savings Rate, and Total Savings.
- **State Management:** Fully utilizes `Zustand` with local-storage persistence middleware so your data layout changes stay put even after a refresh.
- **Responsive Design:** Completely mobile, tablet, and desktop friendly using standard flex/grid layouts with native Framer Motion animations across DOM layers.

## 🛠️ Technology Stack

- **Framework:** [React 18](https://react.dev/) + [Vite](https://vitejs.dev/)
- **Styling:** [Tailwind CSS v4](https://tailwindcss.com/) with a custom "Obsidian Glass" styling implementation 
- **Animations:** [Framer Motion](https://www.framer.com/motion/)
- **Icons:** [Lucide React](https://lucide.dev/)
- **Charts:** [Recharts](https://recharts.org/)
- **State:** [Zustand](https://github.com/pmndrs/zustand)

## 🏃 Getting Started

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Start Development Server**
   ```bash
   npm run dev
   ```

3. Open up your browser to `http://localhost:5173/` and enjoy!
