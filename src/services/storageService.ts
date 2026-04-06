import AsyncStorage from '@react-native-async-storage/async-storage';
import { Transaction, Category } from '@/types';
import { DEFAULT_CATEGORIES } from '@utils/constants';
import { v4 as uuidv4 } from 'uuid';

const TRANSACTIONS_KEY = '@fm_transactions';
const CATEGORIES_KEY = '@fm_categories';
const THEME_KEY = '@fm_theme';

class StorageService {
  async getTransactions(): Promise<Transaction[]> {
    try {
      const data = await AsyncStorage.getItem(TRANSACTIONS_KEY);
      if (!data) return [];
      return JSON.parse(data).map((t: any) => ({
        ...t,
        date: new Date(t.date),
      }));
    } catch (error) {
      console.error('Error loading transactions:', error);
      return [];
    }
  }

  async saveTransaction(transaction: Transaction): Promise<void> {
    try {
      const existing = await this.getTransactions();
      const updated = [...existing, transaction];
      await AsyncStorage.setItem(TRANSACTIONS_KEY, JSON.stringify(updated));
    } catch (error) {
      console.error('Error saving transaction:', error);
      throw error;
    }
  }

  async updateTransaction(transaction: Transaction): Promise<void> {
    try {
      const existing = await this.getTransactions();
      const updated = existing.map((t) => (t.id === transaction.id ? transaction : t));
      await AsyncStorage.setItem(TRANSACTIONS_KEY, JSON.stringify(updated));
    } catch (error) {
      console.error('Error updating transaction:', error);
      throw error;
    }
  }

  async deleteTransaction(id: string): Promise<void> {
    try {
      const existing = await this.getTransactions();
      const filtered = existing.filter((t) => t.id !== id);
      await AsyncStorage.setItem(TRANSACTIONS_KEY, JSON.stringify(filtered));
    } catch (error) {
      console.error('Error deleting transaction:', error);
      throw error;
    }
  }

  async getCategories(): Promise<Category[]> {
    try {
      const data = await AsyncStorage.getItem(CATEGORIES_KEY);
      if (!data) {
        await this.initializeDefaultCategories();
        return DEFAULT_CATEGORIES;
      }
      return JSON.parse(data);
    } catch (error) {
      console.error('Error loading categories:', error);
      return DEFAULT_CATEGORIES;
    }
  }

  async createCategory(category: Omit<Category, 'id'>): Promise<Category> {
    try {
      const newCategory: Category = {
        ...category,
        id: uuidv4(),
      };
      const existing = await this.getCategories();
      const updated = [...existing, newCategory];
      await AsyncStorage.setItem(CATEGORIES_KEY, JSON.stringify(updated));
      return newCategory;
    } catch (error) {
      console.error('Error creating category:', error);
      throw error;
    }
  }

  private async initializeDefaultCategories(): Promise<void> {
    try {
      await AsyncStorage.setItem(CATEGORIES_KEY, JSON.stringify(DEFAULT_CATEGORIES));
    } catch (error) {
      console.error('Error initializing categories:', error);
    }
  }

  async getTheme(): Promise<boolean> {
    try {
      const theme = await AsyncStorage.getItem(THEME_KEY);
      return theme === 'dark';
    } catch (error) {
      console.error('Error loading theme:', error);
      return false;
    }
  }

  async setTheme(isDark: boolean): Promise<void> {
    try {
      await AsyncStorage.setItem(THEME_KEY, isDark ? 'dark' : 'light');
    } catch (error) {
      console.error('Error saving theme:', error);
    }
  }

  async clearAllData(): Promise<void> {
    try {
      await AsyncStorage.multiRemove([TRANSACTIONS_KEY, CATEGORIES_KEY]);
    } catch (error) {
      console.error('Error clearing data:', error);
    }
  }
}

export const storageService = new StorageService();