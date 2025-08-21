import React from 'react'
import BreakFastCard from './BreakFastCard'

function BreakfastFragment({ quantity, title, subtitle, price, deleteColor, onRemove }) {
    return (
        <div className="max-w-md mx-auto p-4 bg-gray-200 shadow rounded">
            <BreakFastCard
                quantity={quantity}
                title={title}
                subtitle={subtitle}
                price={price}
                deleteColor={deleteColor}
                onRemove={onRemove}
            />
        </div>
    )
};

export default BreakfastFragment
