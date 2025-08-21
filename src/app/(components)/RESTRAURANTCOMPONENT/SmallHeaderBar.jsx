import React from 'react'
import { FiSearch } from 'react-icons/fi';

function SmallHeaderBar() {
    return (
        <div className="w-full max-w-6xl mx-auto px-4 py-4 flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4">

            {/* Left Heading */}
            <h2 className="text-lg sm:text-xl font-bold text-center sm:text-left">
                Pizzas
            </h2>

            {/* Right Search Input */}
            <div className="relative  sm:w-72 md:w-96">
                <input
                    type="text"
                    placeholder="Sort by Pricing"
                    className="pl-10 pr-4 py-2 w-full rounded-full border border-gray-300 focus:outline-none focus:ring-2 focus:ring-orange-400"
                />
                <FiSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500" />
            </div>
        </div>
    )
}

export default SmallHeaderBar