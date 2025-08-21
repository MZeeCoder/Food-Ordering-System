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
        <div className="lg:w-7xl lg:mx-auto mx-4 mb-10">
            <h1 className="tx-32 fnt-bold mb-6">Popular Restaurants</h1>

            <div className="overflow-x-auto ">
                <div className="flex gap-3 flex-nowrap sm:flex-nowrap md:flex-nowrap lg:flex-wrap">
                    {restaurants.map((restaurant, index) => (
                        <div key={index} className="flex-shrink-0">
                            <PopularRestaurantCard
                                image={restaurant.image}
                                name={restaurant.name}
                                bgColor={restaurant.bgColor}
                            />
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}

export default PopularRestaurants;
