import { configureStore } from '@reduxjs/toolkit';
import RecipesReducer from './RecipesSlice';

export const store = configureStore({
    reducer: {
        Recipes: RecipesReducer
    }
});
