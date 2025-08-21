import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

// Example API endpoints (replace with your real ones)
const API_MEALS = 'https://www.themealdb.com/api/json/v1/1/search.php?s=';
const API_AREAS = 'https://www.themealdb.com/api/json/v1/1/list.php?a=list';
const API_CATEGORIES = 'https://www.themealdb.com/api/json/v1/1/list.php?c=list';
const API_INGREDIENTS = 'https://www.themealdb.com/api/json/v1/1/list.php?i=list';

// Thunk to fetch all meals (no filters)
export const fetchAllMeals = createAsyncThunk(
  'meals/fetchAllMeals',
  async (_, thunkAPI) => {
    const response = await fetch(API_MEALS);
    const data = await response.json();
    return data.meals || [];
  }
);

// Thunk to fetch filter options (areas, categories, ingredients)
export const fetchFilters = createAsyncThunk(
  'meals/fetchFilters',
  async () => {
    const [areasRes, categoriesRes, ingredientsRes] = await Promise.all([
      fetch(API_AREAS),
      fetch(API_CATEGORIES),
      fetch(API_INGREDIENTS),
    ]);
    const areasData = await areasRes.json();
    const categoriesData = await categoriesRes.json();
    const ingredientsData = await ingredientsRes.json();

    return {
      areas: areasData.meals || [],
      categories: categoriesData.meals || [],
      ingredients: ingredientsData.meals || [],
    };
  }
);

const initialState = {
  meals: [],
  filteredMeals: [],
  status: 'idle', // 'idle' | 'loading' | 'succeeded' | 'failed'
  error: null,
  options: {
    areas: [],
    categories: [],
    ingredients: [],
  },
  filters: {
    search: '',
    area: '',
    category: '',
    ingredient: '',
  },
};

const MealsSlice = createSlice({
  name: 'meals',
  initialState,
  reducers: {
    setFilter(state, action) {
      const { key, value } = action.payload;
      state.filters[key] = value;

      // Filter meals based on all filters
      state.filteredMeals = state.meals.filter((meal) => {
        // Search filter (case insensitive substring match)
        const matchesSearch = state.filters.search
          ? meal.strMeal.toLowerCase().includes(state.filters.search.toLowerCase())
          : true;

        // Area filter exact match or all
        const matchesArea = state.filters.area
          ? meal.strArea === state.filters.area
          : true;

        // Category filter exact match or all
        const matchesCategory = state.filters.category
          ? meal.strCategory === state.filters.category
          : true;

        // Ingredient filter: meal must contain ingredient (ingredient in strIngredient1..20)
        // Since ingredient filtering is complex, we check if any of the meal's ingredient fields matches filter
        const matchesIngredient = state.filters.ingredient
          ? Object.keys(meal).some((key) =>
              key.startsWith('strIngredient') &&
              meal[key] &&
              meal[key].toLowerCase() === state.filters.ingredient.toLowerCase()
            )
          : true;

        return matchesSearch && matchesArea && matchesCategory && matchesIngredient;
      });
    },

    clearFilters(state) {
      state.filters = {
        search: '',
        area: '',
        category: '',
        ingredient: '',
      };
      state.filteredMeals = state.meals;
    },
  },
  extraReducers(builder) {
    builder
      .addCase(fetchAllMeals.pending, (state) => {
        state.status = 'loading';
      })
      .addCase(fetchAllMeals.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.meals = action.payload;
        state.filteredMeals = action.payload; // initially all meals visible
      })
      .addCase(fetchAllMeals.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.error.message;
      })
      .addCase(fetchFilters.fulfilled, (state, action) => {
        state.options = action.payload;
      });
  },
});

export const { setFilter, clearFilters } = MealsSlice.actions;

export default MealsSlice.reducer;
