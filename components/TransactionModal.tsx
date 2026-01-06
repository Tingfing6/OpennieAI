
import React, { useState } from 'react';
import { X, Calendar, Hash, Type as TextIcon } from 'lucide-react';
import { TransactionType, Category, Account } from '../types';
import { ICON_MAP } from '../constants.tsx';

interface TransactionModalProps {
  isOpen: boolean;
  onClose: () => void;
  categories: Category[];
  accounts: Account[];
  onAdd: (data: any) => void;
}

const TransactionModal: React.FC<TransactionModalProps> = ({ 
  isOpen, onClose, categories, accounts, onAdd 
}) => {
  const [type, setType] = useState<TransactionType>(TransactionType.EXPENSE);
  const [amount, setAmount] = useState('');
  const [categoryId, setCategoryId] = useState(categories[0]?.id || '');
  const [accountId, setAccountId] = useState(accounts[0]?.id || '');
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [note, setNote] = useState('');

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onAdd({
      amount: parseFloat(amount),
      type,
      categoryId,
      accountId,
      date,
      note,
      tags: []
    });
    onClose();
    // Reset
    setAmount('');
    setNote('');
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={onClose} />
      <div className="relative bg-white w-full max-w-md rounded-2xl shadow-2xl overflow-hidden animate-in fade-in zoom-in duration-200">
        <div className="flex items-center justify-between p-4 border-b">
          <h2 className="text-lg font-bold">Add Transaction</h2>
          <button onClick={onClose}><X size={20} className="text-gray-400" /></button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          {/* Type Toggle */}
          <div className="flex p-1 bg-gray-100 rounded-xl">
            {[TransactionType.EXPENSE, TransactionType.INCOME, TransactionType.TRANSFER].map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => setType(t)}
                className={`flex-1 py-2 text-sm font-medium rounded-lg transition-all ${
                  type === t ? 'bg-white shadow-sm text-blue-600' : 'text-gray-500 hover:text-gray-700'
                }`}
              >
                {t.charAt(0) + t.slice(1).toLowerCase()}
              </button>
            ))}
          </div>

          {/* Amount Input */}
          <div className="text-center">
            <input
              type="number"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              placeholder="0.00"
              className="text-4xl font-bold text-center w-full focus:outline-none placeholder-gray-300"
              required
              step="0.01"
              autoFocus
            />
          </div>

          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-gray-50 flex items-center justify-center text-gray-400">
                <Hash size={20} />
              </div>
              <select 
                value={categoryId} 
                onChange={(e) => setCategoryId(e.target.value)}
                className="flex-1 bg-transparent border-b border-gray-100 py-2 focus:border-blue-500 focus:outline-none appearance-none"
              >
                {categories.filter(c => c.type === (type === TransactionType.TRANSFER ? TransactionType.EXPENSE : type)).map(c => (
                  <option key={c.id} value={c.id}>{c.name}</option>
                ))}
              </select>
            </div>

            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-gray-50 flex items-center justify-center text-gray-400">
                <Calendar size={20} />
              </div>
              <input
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="flex-1 bg-transparent border-b border-gray-100 py-2 focus:border-blue-500 focus:outline-none"
              />
            </div>

            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-gray-50 flex items-center justify-center text-gray-400">
                <X size={20} className="rotate-45" />
              </div>
              <select 
                value={accountId} 
                onChange={(e) => setAccountId(e.target.value)}
                className="flex-1 bg-transparent border-b border-gray-100 py-2 focus:border-blue-500 focus:outline-none appearance-none"
              >
                {accounts.map(acc => (
                  <option key={acc.id} value={acc.id}>{acc.name} (${acc.balance})</option>
                ))}
              </select>
            </div>

            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-gray-50 flex items-center justify-center text-gray-400">
                <TextIcon size={20} />
              </div>
              <input
                type="text"
                placeholder="Notes"
                value={note}
                onChange={(e) => setNote(e.target.value)}
                className="flex-1 bg-transparent border-b border-gray-100 py-2 focus:border-blue-500 focus:outline-none"
              />
            </div>
          </div>

          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-4 rounded-xl font-bold hover:bg-blue-700 transition-colors shadow-lg shadow-blue-200"
          >
            Save Transaction
          </button>
        </form>
      </div>
    </div>
  );
};

export default TransactionModal;
