import Image from 'next/image'
import React from 'react'

function FoodCategoryCard({ discount, title, image }) {
    return (
        <div className="relative rounded-lg overflow-hidden shadow hover:shadow-lg transition-shadow duration-300 h-56">
            {/* Background image */}
            <Image
                src={image}
                alt={title}
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 33vw, 300px"
            />

            {/* Discount Badge */}
            <div className="absolute top-3 right-3 bg-black text-white text-sm font-bold px-3 py-1 rounded">
                {discount}
            </div>

            {/* Overlay Info */}
            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 to-transparent p-4">
                <p className="text-sm text-yellow-400 font-medium">Restaurant</p>
                <h3 className="text-lg font-semibold text-white">{title}</h3>
            </div>
        </div>
    )
}

export default FoodCategoryCard
