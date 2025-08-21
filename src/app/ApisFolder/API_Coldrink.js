// file: app/ApisFolder/API.js

const API_cocktails = "https://www.thecocktaildb.com/api/json/v1/1/search.php?s=margarita";

export const getCocktails = async () => {
    try {
        const response = await fetch(API_cocktails);
        if (!response.ok) {
            throw new Error(`HTTP error! Status: ${response.status}`);
        }

        const data = await response.json();

        // Format cocktail data if needed (you can customize this structure)
        const cocktails = data.drinks.map(drink => ({
            id: drink.idDrink,
            name: drink.strDrink,
            category: drink.strCategory,
            instructions: drink.strInstructions,
            image: drink.strDrinkThumb,
            alcoholic: drink.strAlcoholic,
            glass: drink.strGlass
        }));

        return cocktails;
    } catch (error) {
        console.error("Failed to fetch cocktails:", error);
        return [];
    }
};
