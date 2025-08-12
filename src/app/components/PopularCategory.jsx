// PopularCategory.jsx
"use client";
import React from "react";
import { useSelector } from "react-redux";
import PopularCard from "./PopularCard";

function PopularCategory() {
    const { items, loading, error } = useSelector((state) => state.Recipes);

    // Sort by rating, then by review count
    const topRated = [...items]
        .sort((a, b) => {
            if (b.rating === a.rating) {
                return b.reviewCount - a.reviewCount; // If same rating, compare reviews
            }
            return b.rating - a.rating; // Otherwise compare rating
        })
        .slice(0, 6);

    return (
        <div className="max-w-6xl mx-auto px-4 py-8">
            {/* Heading */}
            <h1 className="text-2xl font-bold mb-6">
                Order.uk Popular Categories <span>😊</span>
            </h1>

            {/* API Cards */}
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-6">
                {topRated.map((recipe) => (
                    <PopularCard
                        key={recipe.id}
                        title={recipe.name}
                        image={recipe.image}
                        rating={recipe.rating}
                        reviewCount={recipe.reviewCount}
                    />
                ))}
            </div>
        </div>
    );
}

export default PopularCategory;
