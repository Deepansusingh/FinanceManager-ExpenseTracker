import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { Category } from '@/types';
import { storageService } from '@services/storageService';

export interface CategoryState {
  items: Category[];
  loading: boolean;
  error: string | null;
}

const initialState: CategoryState = {
  items: [],
  loading: false,
  error: null,
};

export const loadCategories = createAsyncThunk(
  'categories/load',
  async () => {
    return await storageService.getCategories();
  }
);

export const createCategory = createAsyncThunk(
  'categories/create',
  async (category: Omit<Category, 'id'>) => {
    const newCategory = await storageService.createCategory(category);
    return newCategory;
  }
);

const categorySlice = createSlice({
  name: 'categories',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(loadCategories.pending, (state) => {
        state.loading = true;
      })
      .addCase(loadCategories.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload;
      })
      .addCase(createCategory.fulfilled, (state, action) => {
        state.items.push(action.payload);
      });
  },
});

export default categorySlice.reducer;