'use client';
import { useEffect } from 'react';
import Image from 'next/image';
import { fetchProducts } from '@/store/ProductSlice';
import { useDispatch, useSelector } from 'react-redux';

function MenuList({ onSelectCategory }) {
    const dispatch = useDispatch();
    const { items: product, loading, error } = useSelector((state) => state.Product);

    useEffect(() => {
        dispatch(fetchProducts());
    }, [dispatch]);


    const uniqueCategories = [...new Set(product.map((item) => item.category))];

    return (
        <div className="w-60 rounded-lg bg-gray-200 p-4">
            {/* Header */}
            <div className="flex items-center gap-2 mb-4">
                <h2 className="flex gap-5 text-blue-950 text-4xl font-bold">
                    <span>
                        <Image
                            src="/images/RestaurantMenu.svg"
                            alt="Menu logo"
                            width={50}
                            height={50}
                        />
                    </span>
                    Menu
                </h2>
            </div>

            {/* Categories */}
            <nav className="flex flex-col gap-2 text-sm font-semibold">
                {loading && <p className="text-sm text-gray-600">Loading categories...</p>}
                {error && <p className="text-sm text-red-600">Error: {error}</p>}
                {!loading && !error && uniqueCategories.length > 0 && (
                    uniqueCategories.map((category) => (
                        <button
                            key={category}
                            onClick={() => onSelectCategory(category)}
                            className="text-left hover:bg-blue-950 hover:text-white px-3 py-2 rounded"
                        >
                            {category}
                        </button>
                    ))
                )}
            </nav>
        </div>
    );
}

export default MenuList;
