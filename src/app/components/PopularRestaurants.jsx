import React from "react";
import PopularRestaurantCard from "./PopularRestaurantCard";

const restaurants = [
    {
        image: "/images/Mecdnols.png",
        name: "McDonald's London",
        bgColor: "#ffcc00",
    },
    {
        image: "/images/papahohns.png",
        name: "Papa Johns",
        bgColor: "#006633",
    },
    {
        image: "/images/Kfc.png",
        name: "KFC West London",
        bgColor: "#ed1c24",
    },
    {
        image: "/images/texas.png",
        name: "Texas Chicken",
        bgColor: "#ffffff",
    },
    {
        image: "/images/burgerking.png",
        name: "Burger King",
        bgColor: "#ff9900",
    },
    {
        image: "/images/shaurma.png",
        name: "Shaurma 1",
        bgColor: "#ffffff",
    },
];

function PopularRestaurants() {
    return (
        <div className="max-w-6xl mx-auto px-4 py-8">
            <h1 className="text-2xl font-bold mb-6">Popular Restaurants</h1>

            <div className="flex flex-wrap justify-center gap-12">
                {restaurants.map((restaurant, index) => (
                    <PopularRestaurantCard
                        key={index}
                        image={restaurant.image}
                        name={restaurant.name}
                        bgColor={restaurant.bgColor}
                    />
                ))}
            </div>
        </div>
    );
}

export default PopularRestaurants;
