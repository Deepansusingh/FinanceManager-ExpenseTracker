import { format, differenceInDays, differenceInMonths } from 'date-fns';

export const formatCurrency = (amount: number, currency: string = 'USD'): string => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency,
  }).format(amount);
};

export const formatDate = (date: Date, pattern: string = 'MMM dd, yyyy'): string => {
  return format(date, pattern);
};

export const formatDateRelative = (date: Date): string => {
  const now = new Date();
  const daysDiff = differenceInDays(now, date);

  if (daysDiff === 0) return 'Today';
  if (daysDiff === 1) return 'Yesterday';
  if (daysDiff < 7) return `${daysDiff} days ago`;

  const monthsDiff = differenceInMonths(now, date);
  if (monthsDiff === 0) return `${daysDiff} days ago`;
  if (monthsDiff === 1) return 'Last month';

  return formatDate(date);
};

export const formatPercentage = (value: number, decimals: number = 1): string => {
  return `${(value * 100).toFixed(decimals)}%`;
};

export const abbreviateNumber = (num: number): string => {
  if (num >= 1000000) return (num / 1000000).toFixed(1) + 'M';
  if (num >= 1000) return (num / 1000).toFixed(1) + 'K';
  return num.toString();
};