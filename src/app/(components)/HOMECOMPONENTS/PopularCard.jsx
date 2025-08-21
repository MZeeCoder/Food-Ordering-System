import React from "react";
import Image from "next/image";
import { FaStar } from "react-icons/fa";

function PopularCard({ image, title, rating }) {
    const getRatingColor = (rating) => {
        if (rating >= 4.5) return "bg-green-500";
        if (rating >= 3.5) return "bg-orange-400";
        return "bg-red-500";
    };

    return (
        <div
            className={`flex flex-col items-center rounded-xl overflow-hidden shadow-sm border transition hover:shadow-md bg-white border-gray-200 max-h-[266px]`}
        >
            {/* Image */}
            <div className="w-full aspect-square relative">
                <Image src={image} alt={title} fill className="object-cover" />
            </div>

            {/* Text content */}
            <div className="w-full relative text-center p-3 h-full">
                <h2 className="text-sm fnt-semibold line-clamp-2">{title}</h2>
            </div>
        </div>
    );
}

export default PopularCard;
