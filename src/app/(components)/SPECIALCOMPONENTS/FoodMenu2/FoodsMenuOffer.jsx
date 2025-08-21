import React from 'react';
import FoodMenu from './FoodMenu';

function FoodsMenuOffer() {
    return (
        <div className='lg:w-7xl lg:mx-auto md:w-2xl mt-5'>
            <h1 className="text-3xl font-extrabold text-orange-500 mb-6">Burgers</h1>
            <FoodMenu />

            <h1 className="mt-5 text-3xl font-extrabold text-orange-500 mb-6">Fries</h1>
            <FoodMenu />

            <h1 className="mt-5 text-3xl font-extrabold text-orange-500 mb-6">Cold Drinks</h1>
            <FoodMenu />
        </div>
    );
}

export default FoodsMenuOffer;
