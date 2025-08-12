// FoodCategory.jsx
"use client";
import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";

import FoodCategoryCard from "./FoodCategoryCard";
import { fetchRecipes } from "@/store/RecipesSlice";

function FoodCategory() {
    const [menuOpen, setMenuOpen] = useState(false);
    const categories_list = ["Vegan", "Sushi", "Pizza & Fast food", "Others"];

    const dispatch = useDispatch();
    const { items, loading, error } = useSelector((state) => state.Recipes);

    useEffect(() => {
        dispatch(fetchRecipes());
    }, [dispatch]);

    if (loading) return <p>Loading...</p>;
    if (error) return <p>Error: {error}</p>;

    console.log(items);

    return (
        <div className="max-w-6xl mx-auto px-4 py-8">
            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <h1 className="text-2xl font-bold">
                    Up to <span className="text-black">-40% Discount Offers 🎉</span>
                </h1>

                {/* Desktop Menu */}
                <nav className="hidden sm:block">
                    <ul className="flex gap-6 text-gray-600 font-medium">
                        {categories_list.map((cat, i) => (
                            <li
                                key={i}
                                className="border border-transparent px-4 py-1 rounded-full cursor-pointer hover:border-orange-400 hover:text-orange-500"
                            >
                                {cat}
                            </li>
                        ))}
                    </ul>
                </nav>

                {/* Mobile Menu Button */}
                <button
                    className="sm:hidden border border-gray-300 px-4 py-2 rounded-lg"
                    onClick={() => setMenuOpen(!menuOpen)}
                >
                    ☰ Menu
                </button>
            </div>

            {/* Mobile Dropdown Menu */}
            {menuOpen && (
                <div className="sm:hidden mt-2 bg-white rounded-lg shadow p-4">
                    <ul className="flex flex-col gap-2 text-gray-600 font-medium">
                        {categories_list.map((cat, i) => (
                            <li
                                key={i}
                                className="px-3 py-2 rounded hover:bg-gray-100 cursor-pointer"
                            >
                                {cat}
                            </li>
                        ))}
                    </ul>
                </div>
            )}

            {/* Cards from API */}
            <div className="mt-8 relative">
                {/* Mobile Scroll Hint */}
                <div className="absolute top-0 right-0 bottom-0 w-10 bg-gradient-to-l from-white pointer-events-none sm:hidden"></div>

                <div className="flex sm:grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 overflow-x-auto sm:overflow-visible flex-nowrap sm:flex-none scroll-smooth snap-x">
                    {items.slice(0, 6).map((recipe, index) => (
                        <div key={index} className="flex-shrink-0 w-72 sm:w-auto sm:h-72 snap-start">
                            <FoodCategoryCard
                                discount={recipe.discount || "-10%"}
                                title={recipe.name}
                                image={recipe.image}
                            />
                        </div>
                    ))}

                </div>
            </div>
        </div>
    );
}

export default FoodCategory;
