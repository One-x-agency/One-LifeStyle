import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import axios from 'axios';

export const fetchProducts = createAsyncThunk(
    "new/fetchProducts",
    async (_, thunkAPI) => {
      try {
        const response = await axios.get("https://dummyjson.com/products?limit=200");
        return response.data;
      } catch (error) {
        return thunkAPI.rejectWithValue(error);
      }
    }
  );

export const fetchCategories = createAsyncThunk(
    "new/fetchCategories",
    async (_, thunkAPI) => {
      try {
        const response = await axios.get("https://dummyjson.com/products/categories");
        return response.data;
      } catch (error) {
        return thunkAPI.rejectWithValue(error);
      }
    }
  );
  const initialState = {
    listOfNumbers: [],
    loading: false,
    products: [],
    categories: [],
    categoriesLoading: false,
  };  
  export const newSlice = createSlice({
    name: "new",
    initialState,
    reducers: {
      updateList: (state, action) => {
        state.listOfNumbers.push(action.payload);
      },
    },
    extraReducers: (builder) => {
      builder
        .addCase(fetchProducts.pending, (state, action) => {
          state.loading = true;
        })
        .addCase(fetchProducts.fulfilled, (state, action) => {
          console.log(action);
          state.products = Array.isArray(action.payload?.products)
            ? action.payload.products
            : [];
          state.loading = false;
        })
        .addCase(fetchProducts.rejected, (state, action) => {
          console.log(action);
          state.loading = false;
        })
        .addCase(fetchCategories.pending, (state, action) => {
          state.categoriesLoading = true;
        })
        .addCase(fetchCategories.fulfilled, (state, action) => {
          console.log(action);
          state.categories = Array.isArray(action.payload)
            ? action.payload
            : [];
          state.categoriesLoading = false;
        })
        .addCase(fetchCategories.rejected, (state, action) => {
          console.log(action);
          state.categoriesLoading = false;
        });
    },
  });

  export const { updateList } = newSlice.actions;

export default newSlice.reducer;