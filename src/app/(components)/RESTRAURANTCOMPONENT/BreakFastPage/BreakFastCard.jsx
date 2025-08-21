import React from 'react'
import { FaTrash } from 'react-icons/fa';

function BreakFastCard({ quantity, title, subtitle, price, deleteColor, onRemove }) {
    const deleteColors = {
        blue: "bg-blue-300 text-blue-700",
        gray: "bg-gray-300 text-gray-700",
        red: "bg-red-500 text-white",
        purple: "bg-purple-300 text-purple-700",
    };

    return (
        <div className="flex items-center justify-between border-b py-4">
            {/* Quantity Circle */}
            <div className="flex items-center space-x-4">
                <div className="w-10 h-10 rounded-full bg-orange-500 text-white flex items-center justify-center font-bold">
                    {quantity}x
                </div>

                {/* Item Details */}
                <div>
                    <div className="text-green-700 font-bold text-lg">£{price}</div>
                    <div className="font-bold">{title}</div>
                    <div className="text-sm text-gray-600">{subtitle}</div>
                </div>
            </div>

            {/* Delete Icon */}
            <div>
                <button
                    onClick={onRemove}
                    className={`w-6 h-6 rounded ${deleteColors[deleteColor]} flex items-center justify-center`}
                >
                    <FaTrash />
                </button>
            </div>
        </div>
    );
};

export default BreakFastCard
