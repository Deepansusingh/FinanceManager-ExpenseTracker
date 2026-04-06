import { TRANSACTION_VALIDATION } from './constants';

export const validateAmount = (amount: number): boolean => {
  return amount > TRANSACTION_VALIDATION.MIN_AMOUNT && amount <= TRANSACTION_VALIDATION.MAX_AMOUNT;
};

export const validateNote = (note: string): boolean => {
  return note.length <= TRANSACTION_VALIDATION.NOTE_MAX_LENGTH;
};

export const validateEmail = (email: string): boolean => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

export const validateTransaction = (data: {
  amount?: number;
  category?: string;
  date?: Date;
  note?: string;
}): { isValid: boolean; errors: string[] } => {
  const errors: string[] = [];

  if (!data.amount || !validateAmount(data.amount)) {
    errors.push('Invalid amount');
  }

  if (!data.category) {
    errors.push('Category is required');
  }

  if (!data.date) {
    errors.push('Date is required');
  }

  if (data.note && !validateNote(data.note)) {
    errors.push('Note is too long');
  }

  return {
    isValid: errors.length === 0,
    errors,
  };
};