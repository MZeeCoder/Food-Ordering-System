"use client";
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { getRecipes } from '@/app/ApisFolder/API';

// Async thunks with unique action prefixes
export const fetchRecipes = createAsyncThunk(
    'categories/fetchRecipes',
    async () => {
        return await getRecipes();
    }
);



// Single slice to handle all three fetches
const RecipesSlice = createSlice({
    name: 'categories',
    initialState: {
        items: [],
        loading: false,
        error: null,
    },
    reducers: {},
    extraReducers: (builder) => {
        builder
            // fetchRecipes
            .addCase(fetchRecipes.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(fetchRecipes.fulfilled, (state, action) => {
                state.loading = false;
                state.items = action.payload;
            })
            .addCase(fetchRecipes.rejected, (state, action) => {
                state.loading = false;
                state.error = action.error.message;
            })
    }
});





export default RecipesSlice.reducer;
