"use"
import React from "react";

function StatsBar() {
    const stats = [
        { number: "546+", label: "Registered Riders" },
        { number: "789,900+", label: "Orders Delivered" },
        { number: "690+", label: "Restaurants Partnered" },
        { number: "17,457+", label: "Food items" },
    ];

    return (
        <div className="w-full bg-orange-500 rounded-lg text-white py-6 px-4">
            <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between">
                {stats.map((stat, index) => (
                    <div
                        key={index}
                        className="flex flex-col items-center sm:items-start text-center sm:text-left px-4 sm:flex-1 relative"
                    >
                        <h2 className="text-2xl font-semibold">{stat.number}</h2>
                        <p className="text-sm font-medium">{stat.label}</p>

                        {/* Divider for desktop */}
                        {index !== stats.length - 1 && (
                            <div className="hidden sm:block absolute right-0 top-1/2 -translate-y-1/2 h-10 w-px bg-white/50"></div>
                        )}
                    </div>
                ))}
            </div>
        </div>
    );
}

export default StatsBar;
