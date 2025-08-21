import React, { useState } from 'react';
import Image from 'next/image';
import { FaPepperHot } from 'react-icons/fa';

export default function PizzaCard({ product, onSelect }) {
    const [selectedSize, setSelectedSize] = useState('Small');

    const sizes = [
        { name: 'Small', price: (product.price * 0.9).toFixed(2) },
        { name: 'Medium', price: (product.price * 1).toFixed(2) },
        { name: 'Large', price: (product.price * 1.2).toFixed(2) },
        { name: 'XL Large with Sauces', price: (product.price * 1.5).toFixed(2) },
    ];

    return (
        <div
            className="w-full p-4 bg-gray-200 rounded-xl shadow-md flex flex-col sm:flex-row items-start space-x-0 sm:space-x-6 space-y-4 sm:space-y-0 cursor-pointer"
            onClick={onSelect}
        >
            {/* Left Section */}
            <div className="flex-1">
                <h2 className="text-xl font-bold mb-1">{product.name}</h2>

                <div className="flex items-center space-x-1 mb-2">
                    {[...Array(5)].map((_, i) => (
                        <FaPepperHot
                            key={i}
                            className={i < product.rating ? 'text-red-500' : 'text-gray-300'}
                        />
                    ))}
                </div>

                <p className="text-gray-700 text-sm mb-1">ID: {product.id}</p>
                <p className="text-gray-600 text-sm mb-2">
                    {product.description || 'No description available.'}
                </p>

                <div className="flex flex-wrap gap-2 mt-2">
                    {sizes.map(({ name, price }) => {
                        const isSelected = name === selectedSize;
                        return (
                            <button
                                key={name}
                                onClick={(e) => {
                                    e.stopPropagation(); // prevent triggering parent onClick
                                    setSelectedSize(name);
                                }}
                                className={`flex items-center px-2 py-1 rounded border text-sm whitespace-nowrap transition ${isSelected
                                    ? 'bg-[#0b0b28] text-white font-semibold'
                                    : 'bg-white text-black'
                                    }`}
                            >
                                <span>{name}</span>
                                <span className="ml-2 bg-green-600 text-white px-2 py-0.5 rounded text-xs font-semibold">
                                    £{price}
                                </span>
                            </button>
                        );
                    })}
                </div>
            </div>

            {/* Right Section */}
            <div className="w-24 h-24 rounded-full overflow-hidden border self-center sm:self-start">
                <Image
                    src={product.image}
                    alt={product.name}
                    width={96}
                    height={96}
                    className="object-cover"
                />
            </div>
        </div>
    );
}
