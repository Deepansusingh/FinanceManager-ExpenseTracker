import { createSlice } from '@reduxjs/toolkit';
import { BudgetAlert } from '@/types';

export interface BudgetState {
  alerts: BudgetAlert[];
}

const initialState: BudgetState = {
  alerts: [],
};

const budgetSlice = createSlice({
  name: 'budget',
  initialState,
  reducers: {},
});

export default budgetSlice.reducer;
