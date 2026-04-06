import { Category } from '@/types';

export const DEFAULT_CATEGORIES: Category[] = [
  // Income Categories
  { id: '1', name: 'Salary', icon: '💼', color: '#10B981', type: 'income', isCustom: false },
  { id: '2', name: 'Freelance', icon: '💻', color: '#34D399', type: 'income', isCustom: false },
  { id: '3', name: 'Investment', icon: '📈', color: '#6366F1', type: 'income', isCustom: false },
  { id: '4', name: 'Bonus', icon: '🎁', color: '#EC4899', type: 'income', isCustom: false },

  // Expense Categories
  { id: '5', name: 'Food & Dining', icon: '🍔', color: '#F59E0B', type: 'expense', isCustom: false },
  { id: '6', name: 'Transportation', icon: '🚗', color: '#3B82F6', type: 'expense', isCustom: false },
  { id: '7', name: 'Entertainment', icon: '🎬', color: '#EC4899', type: 'expense', isCustom: false },
  { id: '8', name: 'Shopping', icon: '🛍️', color: '#8B5CF6', type: 'expense', isCustom: false },
  { id: '9', name: 'Utilities', icon: '💡', color: '#F59E0B', type: 'expense', isCustom: false },
  { id: '10', name: 'Healthcare', icon: '⚕️', color: '#EF4444', type: 'expense', isCustom: false },
  { id: '11', name: 'Education', icon: '📚', color: '#06B6D4', type: 'expense', isCustom: false },
  { id: '12', name: 'Travel', icon: '✈️', color: '#14B8A6', type: 'expense', isCustom: false },
];

export const TRANSACTION_VALIDATION = {
  MIN_AMOUNT: 0,
  MAX_AMOUNT: 9999999,
  NOTE_MAX_LENGTH: 500,
};