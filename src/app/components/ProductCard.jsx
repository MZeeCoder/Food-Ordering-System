import React from "react";
import { FiPlus } from "react-icons/fi";

export default function ProductCard({ title, description, price, image }) {
    return (
        <div className="bg-gray-200 rounded-2xl shadow-md p-4 flex justify-between items-center w-90 mx-auto max-w-md">
            {/* Left: Text */}
            <div className="flex-1 pr-4">
                <h3 className="text-lg font-semibold text-gray-900">{title}</h3>
                <p className="text-sm text-gray-500 mt-1">{description}</p>
                <p className="text-base font-bold text-gray-900 mt-2">{price}</p>
            </div>

            {/* Right: Image + Add Button */}
            <div className="relative">
                <img
                    src={image}
                    alt={title}
                    className="w-28 h-28 object-cover rounded-xl"
                />
                <button className="absolute bottom-2 right-2 bg-white rounded-full shadow-lg p-2 hover:bg-gray-100 transition">
                    <FiPlus size={20} className="text-black" />
                </button>
            </div>
        </div>
    );
}
