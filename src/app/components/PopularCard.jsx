// PopularCard.jsx
import React from "react";
import Image from "next/image";
import { FaStar } from "react-icons/fa"; // Install: npm i react-icons

function PopularCard({ image, title, rating, reviewCount, active }) {
    // Choose color based on rating
    const getRatingColor = (rating) => {
        if (rating >= 4.5) return "bg-green-500";
        if (rating >= 3.5) return "bg-orange-400";
        return "bg-red-500";
    };

    return (
        <div
            className={`flex flex-col items-center h-full  rounded-xl overflow-hidden shadow-sm border transition hover:shadow-md ${active ? "bg-amber-50 border-amber-200" : "bg-white border-gray-200"
                }`}
        >
            {/* Image */}
            <div className="w-full aspect-square relative">
                <Image src={image} alt={title} fill className="object-cover" />
            </div>

            {/* Text content */}
            <div className="w-full relative text-center h-25 p-3">
                <h2 className="text-sm font-semibold">{title}</h2>

                {/* ⭐ Rating */}
                {rating && (
                    <div
                        className={`flex absolute items-center mx-4 h-10 w-30  bottom-2 px-5  gap-1 rounded-full text-white font-medium ${getRatingColor(
                            rating
                        )}`}
                    >
                        <FaStar className="text-yellow-200" size={12} />
                        {rating.toFixed(1)}

                        {reviewCount && (
                            <span className="text-gray-500">({reviewCount} )</span>
                        )}
                    </div>


                )}
            </div>
        </div>
    );
}

export default PopularCard;
