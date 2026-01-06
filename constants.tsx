
import React from 'react';
import { 
  Utensils, ShoppingBag, Car, Home, Heart, Lightbulb, 
  Briefcase, Plus, Wallet, CreditCard, Landmark, PiggyBank,
  Coffee, Laptop, Plane, Gift, Dumbbell
} from 'lucide-react';
import { Category, TransactionType, Account } from './types';

export const COLORS = {
  income: '#34a853',
  expense: '#dc2626',
  warning: '#f59e0b',
  primary: '#3b82f6',
  background: '#f8f9fa',
  text: '#202124'
};

export const DEFAULT_CATEGORIES: Category[] = [
  { id: '1', name: 'Food', icon: 'Utensils', color: '#ef4444', type: TransactionType.EXPENSE },
  { id: '2', name: 'Shopping', icon: 'ShoppingBag', color: '#3b82f6', type: TransactionType.EXPENSE },
  { id: '3', name: 'Transport', icon: 'Car', color: '#f59e0b', type: TransactionType.EXPENSE },
  { id: '4', name: 'Housing', icon: 'Home', color: '#8b5cf6', type: TransactionType.EXPENSE },
  { id: '5', name: 'Salary', icon: 'Briefcase', color: '#10b981', type: TransactionType.INCOME },
  { id: '6', name: 'Leisure', icon: 'Heart', color: '#ec4899', type: TransactionType.EXPENSE },
  { id: '7', name: 'Bills', icon: 'Lightbulb', color: '#6366f1', type: TransactionType.EXPENSE },
];

export const ICON_MAP: Record<string, any> = {
  Utensils, ShoppingBag, Car, Home, Heart, Lightbulb, Briefcase, Plus, 
  Wallet, CreditCard, Landmark, PiggyBank, Coffee, Laptop, Plane, Gift, Dumbbell
};

export const DEFAULT_ACCOUNTS: Account[] = [
  { id: 'acc1', name: 'Cash', type: 'CASH', balance: 500, currency: 'USD', icon: 'Wallet' },
  { id: 'acc2', name: 'Chase Bank', type: 'BANK', balance: 4200, currency: 'USD', icon: 'Landmark' },
  { id: 'acc3', name: 'Visa Credit', type: 'CREDIT', balance: -120, currency: 'USD', icon: 'CreditCard' },
];
