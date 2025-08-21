"use client";
import React from "react";
import { useSelector } from "react-redux";
import PopularCard from "./PopularCard";

function PopularCategory() {
    const { items, loading, error } = useSelector((state) => state.Recipes);

    const topRated = [...items]
        .sort((a, b) => {
            if (b.rating === a.rating) {
                return b.reviewCount - a.reviewCount;
            }
            return b.rating - a.rating;
        })
        .slice(0, 6);

    return (
        <div className="py-8 px-4 lg:px-0 lg:bg-white bg-gray-200">
            <div className="lg:w-7xl md:w-2xl mx-auto">
                {/* Heading */}
                <h1 className="tx-32 fnt-bold mb-6">
                    Order.uk Popular Categories <span>😊</span>
                </h1>

                {/* Grid: 2 columns on small, 3 on medium, 6 on large */}
                <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-6 gap-4">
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
        </div>
    );
}

export default PopularCategory;
