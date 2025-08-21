const API_recipes = "https://dummyjson.com/recipes";
const BASE_IMAGE_URL = "https://cdn.dummyjson.com/recipe-images/";

export const getRecipes = async () => {
    try {
        const response = await fetch(API_recipes);
        if (!response.ok) {
            throw new Error(`HTTP error! Status: ${response.status}`);
        }
        const data = await response.json();

        // Ensure each recipe image has full path
        const recipesWithFullImage = data.recipes.map(recipe => ({
            ...recipe,
            image: recipe.image.startsWith("http")
                ? recipe.image
                : `${BASE_IMAGE_URL}${recipe.image}`
        }));

        return recipesWithFullImage;
    } catch (error) {
        console.error("Failed to fetch recipes:", error);
        return [];
    }
};
