import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import { Transaction } from '@/types';
import { storageService } from '@services/storageService';
import { v4 as uuidv4 } from 'uuid';

export interface TransactionState {
  items: Transaction[];
  loading: boolean;
  error: string | null;
}

const initialState: TransactionState = {
  items: [],
  loading: false,
  error: null,
};

export const loadTransactions = createAsyncThunk(
  'transactions/load',
  async () => {
    return await storageService.getTransactions();
  }
);

export const saveTransaction = createAsyncThunk(
  'transactions/save',
  async (transaction: Omit<Transaction, 'id'>) => {
    const newTransaction: Transaction = {
      ...transaction,
      id: uuidv4(),
      date: transaction.date instanceof Date ? (transaction.date.toISOString() as any) : transaction.date,
    };
    await storageService.saveTransaction(newTransaction);
    return newTransaction;
  }
);

export const deleteTransaction = createAsyncThunk(
  'transactions/delete',
  async (id: string) => {
    await storageService.deleteTransaction(id);
    return id;
  }
);

export const updateTransaction = createAsyncThunk(
  'transactions/update',
  async (transaction: Transaction) => {
    await storageService.updateTransaction(transaction);
    return transaction;
  }
);

const transactionSlice = createSlice({
  name: 'transactions',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(loadTransactions.pending, (state) => {
        state.loading = true;
      })
      .addCase(loadTransactions.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload;
      })
      .addCase(loadTransactions.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || 'Failed to load transactions';
      })
      .addCase(saveTransaction.fulfilled, (state, action) => {
        state.items.push(action.payload);
      })
      .addCase(deleteTransaction.fulfilled, (state, action) => {
        state.items = state.items.filter((t) => t.id !== action.payload);
      })
      .addCase(updateTransaction.fulfilled, (state, action) => {
        const index = state.items.findIndex((t) => t.id === action.payload.id);
        if (index !== -1) {
          state.items[index] = action.payload;
        }
      });
  },
});

export default transactionSlice.reducer;