"use client";
import React, { useState } from "react";
import ProductCard from "./ProductCard";

function FoodMenu() {
    const [products] = useState([
        {
            id: 1,
            name: "Royal Cheese Burger with extra Fries",
            description:
                "1 McChicken™, 1 Big Mac™, 1 Royal Cheeseburger, 3 medium fries",
            price: 23.1,
            image: "/images/coldrink.png",
        },
        {
            id: 2,
            name: "Big Mac Meal",
            description: "1 Big Mac™, medium fries, and a medium drink",
            price: 8.99,
            image: "/images/coldrink.png",
        },
        {
            id: 3,
            name: "Chicken McNuggets 20pcs",
            description: "20 Chicken McNuggets with your choice of sauces",
            price: 12.5,
            image: "/images/coldrink.png",
        },
        {
            id: 4,
            name: "Royal Cheese Burger with extra Fries",
            description:
                "1 McChicken™, 1 Big Mac™, 1 Royal Cheeseburger, 3 medium fries",
            price: 23.1,
            image: "/images/coldrink.png",
        },
        {
            id: 5,
            name: "Big Mac Meal",
            description: "1 Big Mac™, medium fries, and a medium drink",
            price: 8.99,
            image: "/images/coldrink.png",
        },
        {
            id: 6,
            name: "Chicken McNuggets 20pcs",
            description: "20 Chicken McNuggets with your choice of sauces",
            price: 12.5,
            image: "/images/coldrink.png",
        },
    ]);

    return (
        <div className="max-w-6xl mx-auto m-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {products.map((item) => (
                <ProductCard
                    key={item.id + Math.random()} // avoid duplicate key issue
                    title={item.name}
                    description={item.description}
                    price={`GBP ${item.price.toFixed(2)}`}
                    image={item.image}
                />
            ))}
        </div>
    );
}

export default FoodMenu;
