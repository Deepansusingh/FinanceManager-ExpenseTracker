import { useAppDispatch, useAppSelector } from '@store/store';
import { saveTransaction, loadTransactions, deleteTransaction } from '@store/slices/transactionSlice';
import { Transaction } from '@/types';
import { useEffect } from 'react';

export const useTransaction = () => {
  const dispatch = useAppDispatch();
  const transactions = useAppSelector((state) => state.transactions.items);
  const loading = useAppSelector((state) => state.transactions.loading);
  const error = useAppSelector((state) => state.transactions.error);



  const addTransaction = async (transaction: Omit<Transaction, 'id'>) => {
    return dispatch(saveTransaction(transaction));
  };

  const removeTransaction = async (id: string) => {
    return dispatch(deleteTransaction(id));
  };

  return {
    transactions,
    loading,
    error,
    addTransaction,
    removeTransaction,
  };
};