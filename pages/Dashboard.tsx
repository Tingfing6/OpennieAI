
import React from 'react';
import { TrendingUp, TrendingDown, ArrowRight, Wallet, ShoppingBag } from 'lucide-react';
import { AppState, TransactionType } from '../types';
import { ICON_MAP } from '../constants.tsx';

interface DashboardProps {
  state: AppState;
}

const Dashboard: React.FC<DashboardProps> = ({ state }) => {
  const totalBalance = state.accounts.reduce((acc, curr) => acc + curr.balance, 0);
  
  const monthlyTransactions = state.transactions.filter(t => {
    const d = new Date(t.date);
    const now = new Date();
    return d.getMonth() === now.getMonth() && d.getFullYear() === now.getFullYear();
  });

  const income = monthlyTransactions
    .filter(t => t.type === TransactionType.INCOME)
    .reduce((sum, t) => sum + t.amount, 0);
    
  const expenses = monthlyTransactions
    .filter(t => t.type === TransactionType.EXPENSE)
    .reduce((sum, t) => sum + t.amount, 0);

  return (
    <div className="space-y-8 pb-20">
      <header className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h2 className="text-gray-500 font-medium">Total Balance</h2>
          <h1 className="text-4xl font-bold tracking-tight">${totalBalance.toLocaleString()}</h1>
        </div>
        <div className="flex gap-4">
          <div className="bg-white p-3 rounded-2xl border border-gray-100 flex items-center gap-3 shadow-sm min-w-[140px]">
            <div className="w-10 h-10 rounded-full bg-green-50 flex items-center justify-center text-green-600">
              <TrendingUp size={20} />
            </div>
            <div>
              <div className="text-xs text-gray-500">Income</div>
              <div className="font-bold text-green-600">+${income.toLocaleString()}</div>
            </div>
          </div>
          <div className="bg-white p-3 rounded-2xl border border-gray-100 flex items-center gap-3 shadow-sm min-w-[140px]">
            <div className="w-10 h-10 rounded-full bg-red-50 flex items-center justify-center text-red-600">
              <TrendingDown size={20} />
            </div>
            <div>
              <div className="text-xs text-gray-500">Expenses</div>
              <div className="font-bold text-red-600">-${expenses.toLocaleString()}</div>
            </div>
          </div>
        </div>
      </header>

      <section>
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-bold text-lg">My Accounts</h3>
          <button className="text-blue-600 text-sm font-medium flex items-center gap-1">
            View all <ArrowRight size={14} />
          </button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {state.accounts.map(acc => {
            // Fix: Imported Wallet from lucide-react to satisfy the fallback reference
            const Icon = ICON_MAP[acc.icon] || Wallet;
            return (
              <div key={acc.id} className="bg-white p-5 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow group">
                <div className="flex items-center justify-between mb-4">
                  <div className="w-12 h-12 rounded-xl bg-gray-50 flex items-center justify-center text-gray-600 group-hover:bg-blue-50 group-hover:text-blue-600 transition-colors">
                    <Icon size={24} />
                  </div>
                  <span className="text-xs px-2 py-1 bg-gray-100 rounded-full text-gray-500 uppercase tracking-wider font-semibold">
                    {acc.type}
                  </span>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-700">{acc.name}</h4>
                  <div className="text-xl font-bold">${acc.balance.toLocaleString()}</div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <section>
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-bold text-lg">Recent Transactions</h3>
          <button className="text-blue-600 text-sm font-medium flex items-center gap-1">
            History <ArrowRight size={14} />
          </button>
        </div>
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
          {state.transactions.length === 0 ? (
            <div className="p-8 text-center text-gray-400">
              No transactions yet. Start by adding one!
            </div>
          ) : (
            <div className="divide-y divide-gray-50">
              {state.transactions.slice(0, 5).map(tx => {
                const category = state.categories.find(c => c.id === tx.categoryId);
                // Fix: Imported ShoppingBag from lucide-react to satisfy the fallback reference
                const Icon = category ? (ICON_MAP[category.icon] || ShoppingBag) : ShoppingBag;
                return (
                  <div key={tx.id} className="flex items-center gap-4 p-4 hover:bg-gray-50 transition-colors">
                    <div 
                      className="w-12 h-12 rounded-full flex items-center justify-center text-white shrink-0"
                      style={{ backgroundColor: category?.color || '#3b82f6' }}
                    >
                      <Icon size={20} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="font-semibold truncate">{tx.note || category?.name}</div>
                      <div className="text-xs text-gray-500">{new Date(tx.date).toLocaleDateString()}</div>
                    </div>
                    <div className={`font-bold ${tx.type === TransactionType.INCOME ? 'text-green-600' : 'text-gray-900'}`}>
                      {tx.type === TransactionType.INCOME ? '+' : '-'}${tx.amount.toLocaleString()}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

export default Dashboard;
