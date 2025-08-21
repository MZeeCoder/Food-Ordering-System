import React from "react";
import Image from "next/image";

function PopularRestaurantCard({ image, name, bgColor }) {
    return (
        <div
            className="flex flex-col w-[200px] h-[210px] rounded-xl overflow-hidden shadow transition-shadow duration-300 hover:shadow-md transform hover:scale-105"
            style={{ cursor: "pointer" }}
        >
            {/* Logo background */}
            <div
                className="flex items-center justify-center h-[160px] w-full"
                style={{ backgroundColor: bgColor }}
            >
                <Image
                    src={image}
                    alt={name}
                    width={200}
                    height={200}
                    className="object-contain"
                />
            </div>

            {/* Name bar */}
            <div className="bg-gradient-to-r h-[66px] from-orange-400 to-orange-500 flex items-center justify-center   py-2">
                <h2 className="text-white tx-18 fnt-bold">{name}</h2>
            </div>
        </div>
    );
}

export default PopularRestaurantCard;
