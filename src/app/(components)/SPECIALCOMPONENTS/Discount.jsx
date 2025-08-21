"use client";
import React, { useEffect, useState } from "react";
import DiscountCard from "./DiscountCard";

function Discount() {
    const [offers, setOffers] = useState([]);

    useEffect(() => {
        const fakeApiData = [
            {
                title: "First Order Discount",
                subtitle: "McDonald's East London",
                discount: 20,
                image: "/images/discountphoto.png",
            },
            {
                title: "Burger Combo Deal",
                subtitle: "KFC Downtown",
                discount: 15,
                image: "/images/veganDiscount.png",
            },
            {
                title: "Free Dessert with Meal",
                subtitle: "Pizza Hut Central",
                discount: 10,
                image: "/images/icream.png",
            },
        ];

        setTimeout(() => {
            setOffers(fakeApiData);
        }, 500);
    }, []);

    return (
        <div className="lg:w-7xl lg:mx-auto md:w-2xl  grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10 mt-6">
            {offers.map((offer, index) => (
                <DiscountCard
                    key={index}
                    title={offer.title}
                    subtitle={offer.subtitle}
                    discount={offer.discount}
                    image={offer.image}
                    width={370}
                    height={255}
                />
            ))}
        </div>
    );
}

export default Discount;
