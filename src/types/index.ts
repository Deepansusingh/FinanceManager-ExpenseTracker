export interface Transaction {
  id: string;
  type: 'income' | 'expense';
  amount: number;
  category: Category;
  date: Date;
  note: string;
  receipt?: string;
  tags?: string[];
  recurring?: RecurringConfig;
}

export interface Category {
  id: string;
  name: string;
  icon: string;
  color: string;
  type: 'income' | 'expense';
  budget?: number;
  isCustom: boolean;
}

export interface RecurringConfig {
  frequency: 'daily' | 'weekly' | 'biweekly' | 'monthly' | 'yearly';
  endDate?: Date;
  active: boolean;
}

export interface MonthlyReport {
  month: string;
  year: number;
  totalIncome: number;
  totalExpense: number;
  balance: number;
  categoryBreakdown: CategorySpending[];
}

export interface CategorySpending {
  category: Category;
  amount: number;
  percentage: number;
  count: number;
}

export interface BudgetAlert {
  id: string;
  categoryId: string;
  threshold: number;
  currentSpending: number;
  severity: 'warning' | 'critical';
}

export interface AppState {
  transactions: Transaction[];
  categories: Category[];
  isDarkMode: boolean;
  budgetAlerts: BudgetAlert[];
  selectedPeriod: 'week' | 'month' | 'year';
}