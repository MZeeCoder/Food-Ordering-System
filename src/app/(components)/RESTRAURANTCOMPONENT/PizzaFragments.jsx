import React from 'react';
import PizzaCard from './PizzaCard';

function PizzaFragments({ products, selectedCategory, onSelectProduct }) {
    const filteredProducts = products
        .filter((item) => item.category === selectedCategory)
        .slice(0, 6);

    return (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 ml-2">
            {filteredProducts.length === 0 ? (
                <p className="text-gray-500 col-span-full">No items found in this category.</p>
            ) : (
                filteredProducts.map((product) => (
                    <PizzaCard
                        key={product.id}
                        product={product}
                        onSelect={() => onSelectProduct(product)}
                    />
                ))
            )}
        </div>
    );
}

export default PizzaFragments;
