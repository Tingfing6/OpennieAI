
import { useState, useEffect, useCallback } from 'react';
import { Transaction, Account, Category, Budget, AppState, TransactionType } from '../types';
import { DEFAULT_ACCOUNTS, DEFAULT_CATEGORIES } from '../constants';

const STORAGE_KEY = 'opennie_state';

export function useFinance() {
  const [state, setState] = useState<AppState>(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) return JSON.parse(saved);
    return {
      transactions: [],
      accounts: DEFAULT_ACCOUNTS,
      categories: DEFAULT_CATEGORIES,
      budgets: [],
      currency: 'USD'
    };
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }, [state]);

  const addTransaction = useCallback((transaction: Omit<Transaction, 'id'>) => {
    const id = Math.random().toString(36).substr(2, 9);
    const newTransaction = { ...transaction, id };

    setState(prev => {
      // Update account balance
      const newAccounts = prev.accounts.map(acc => {
        if (acc.id === transaction.accountId) {
          const change = transaction.type === TransactionType.INCOME ? transaction.amount : -transaction.amount;
          return { ...acc, balance: acc.balance + change };
        }
        if (transaction.type === TransactionType.TRANSFER && acc.id === transaction.toAccountId) {
          return { ...acc, balance: acc.balance + transaction.amount };
        }
        return acc;
      });

      return {
        ...prev,
        transactions: [newTransaction, ...prev.transactions],
        accounts: newAccounts
      };
    });
  }, []);

  const deleteTransaction = useCallback((id: string) => {
    setState(prev => {
      const tx = prev.transactions.find(t => t.id === id);
      if (!tx) return prev;

      const newAccounts = prev.accounts.map(acc => {
        if (acc.id === tx.accountId) {
          const change = tx.type === TransactionType.INCOME ? -tx.amount : tx.amount;
          return { ...acc, balance: acc.balance + change };
        }
        if (tx.type === TransactionType.TRANSFER && acc.id === tx.toAccountId) {
          return { ...acc, balance: acc.balance - tx.amount };
        }
        return acc;
      });

      return {
        ...prev,
        transactions: prev.transactions.filter(t => t.id !== id),
        accounts: newAccounts
      };
    });
  }, []);

  return {
    state,
    addTransaction,
    deleteTransaction
  };
}
