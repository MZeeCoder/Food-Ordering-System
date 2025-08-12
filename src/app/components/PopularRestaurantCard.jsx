import React from "react";
import Image from "next/image";

function PopularRestaurantCard({ image, name, bgColor }) {
    return (
        <div
            className="flex flex-col w-[140px] rounded-xl overflow-hidden shadow transition-shadow duration-300 hover:shadow-md transform hover:scale-105"
            style={{ cursor: "pointer" }}
        >
            {/* Logo background */}
            <div
                className="flex items-center justify-center h-[120px] w-full"
                style={{ backgroundColor: bgColor }}
            >
                <Image
                    src={image}
                    alt={name}
                    width={80}
                    height={80}
                    className="object-contain"
                />
            </div>

            {/* Name bar */}
            <div className="bg-gradient-to-r from-orange-400 to-orange-500 text-center py-2">
                <h2 className="text-white text-xs font-semibold">{name}</h2>
            </div>
        </div>
    );
}

export default PopularRestaurantCard;
