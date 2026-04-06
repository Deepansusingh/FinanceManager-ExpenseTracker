import { useMemo } from 'react';
import { Transaction, CategorySpending, MonthlyReport } from '@/types';
import { format } from 'date-fns';

export const useAnalytics = (transactions: Transaction[]) => {
  const currentMonth = useMemo(() => {
    const today = new Date();
    return transactions.filter((t: Transaction) => {
      const tDate = new Date(t.date);
      return (
        tDate.getMonth() === today.getMonth() &&
        tDate.getFullYear() === today.getFullYear()
      );
    });
  }, [transactions]);

  const totalIncome = useMemo(() => {
    return currentMonth
      .filter((t: Transaction) => t.type === 'income')
      .reduce((sum: number, t: Transaction) => sum + t.amount, 0);
  }, [currentMonth]);

  const totalExpense = useMemo(() => {
    return currentMonth
      .filter((t: Transaction) => t.type === 'expense')
      .reduce((sum: number, t: Transaction) => sum + t.amount, 0);
  }, [currentMonth]);

  const balance = useMemo(() => totalIncome - totalExpense, [totalIncome, totalExpense]);

  const categoryBreakdown = useMemo(() => {
    const expenses = currentMonth.filter((t: Transaction) => t.type === 'expense');
    const grouped = expenses.reduce(
      (acc: Record<string, { category: any; amount: number; count: number }>, transaction: Transaction) => {
        const categoryId = transaction.category.id;
        if (!acc[categoryId]) {
          acc[categoryId] = {
            category: transaction.category,
            amount: 0,
            count: 0,
          };
        }
        acc[categoryId].amount += transaction.amount;
        acc[categoryId].count += 1;
        return acc;
      },
      {} as Record<string, { category: any; amount: number; count: number }>
    );

    const breakdown: CategorySpending[] = (Object.values(grouped) as Array<{ category: any; amount: number; count: number }>).map((item) => ({
      ...item,
      percentage: totalExpense > 0 ? item.amount / totalExpense : 0,
    }));

    return breakdown.sort((a, b) => b.amount - a.amount);
  }, [currentMonth, totalExpense]);

  return {
    totalIncome,
    totalExpense,
    balance,
    categoryBreakdown,
    currentMonthTransactions: currentMonth,
  };
};