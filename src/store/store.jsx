// store.js
import { configureStore } from '@reduxjs/toolkit';
import RecipesReducer from './RecipesSlice';
import ColdrinkReducer from './ColdrinkSlice';
import MealsReducer from './MealsSlice'
import ProductReducer from './ProductSlice'

export const store = configureStore({
    reducer: {
        Recipes: RecipesReducer,
        Coldrinks: ColdrinkReducer,
        meals: MealsReducer,
        Product: ProductReducer,
    }
});
