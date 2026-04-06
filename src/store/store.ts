import { configureStore } from '@reduxjs/toolkit';
import { TypedUseSelectorHook, useDispatch, useSelector } from 'react-redux';
import transactionReducer from './slices/transactionSlice';
import categoryReducer from './slices/categorySlice';
import themeReducer from './slices/themeSlice';
import budgetReducer from './slices/budgetSlice';

export const store = configureStore({
  reducer: {
    transactions: transactionReducer,
    categories: categoryReducer,
    theme: themeReducer,
    budget: budgetReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

export const useAppDispatch = () => useDispatch<AppDispatch>();
export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector;