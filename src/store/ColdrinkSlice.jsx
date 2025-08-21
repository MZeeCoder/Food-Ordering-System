"use client";
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { getCocktails } from '@/app/ApisFolder/API_Coldrink';

// Async thunk to fetch cocktail data
export const fetchCocktails = createAsyncThunk(
    'coldrink/fetchCocktails',
    async () => {
        return await getCocktails();
    }
);

// Redux slice for coldrink
const ColdrinkSlice = createSlice({
    name: 'coldrink',
    initialState: {
        items: [],
        loading: false,
        error: null,
    },
    reducers: {},
    extraReducers: (builder) => {
        builder
            .addCase(fetchCocktails.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(fetchCocktails.fulfilled, (state, action) => {
                state.loading = false;
                state.items = action.payload;
            })
            .addCase(fetchCocktails.rejected, (state, action) => {
                state.loading = false;
                state.error = action.error.message;
            });
    }
});

export default ColdrinkSlice.reducer;
