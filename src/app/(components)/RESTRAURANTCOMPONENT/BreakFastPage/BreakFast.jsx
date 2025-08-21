import React from 'react'
import { FaShoppingBasket, FaCheckCircle } from 'react-icons/fa';
import { FaChevronDown, FaArrowRight, FaMotorcycle, FaStore } from 'react-icons/fa';
import BreakfastFragment from './BreakfastFragment'
import { Passero_One } from 'next/font/google';
import Link from 'next/link';

function BreakFast({ selectedProducts = [], onRemoveProduct }) {
    // Calculate total price
    const subtotal = selectedProducts.reduce((sum, p) => sum + p.price, 0);
    const discounts = 3.00; // example fixed discount
    const deliveryFee = 2.50;
    const totalToPay = subtotal - discounts + deliveryFee;

    const handleOeder = () => {
        if (totalToPay < 20) {
            const diff = (20 - totalToPay).toFixed(2);
            alert(`Minimum delivery is £20.\nYou must spend £${diff} more.`);
        } else {
            alert("Your order is done!");
        }
    };


    return (
        <div className="max-w-md mx-auto bg-gray-200 rounded shadow-2xl overflow-hidden">
            {/* Header */}
            <div className="bg-green-700 text-white px-6 py-4 flex items-center space-x-3">
                <div className="relative">
                    <FaShoppingBasket className="text-3xl" />
                    <FaCheckCircle className="absolute -top-1 -right-2 text-white bg-green-700 rounded-full text-sm" />
                </div>
                <h2 className="text-xl font-semibold">My Basket</h2>
            </div>

            {/* Basket Items */}
            {selectedProducts.length > 0 ? (
                selectedProducts.map((product) => (
                    <BreakfastFragment
                        key={product.id}
                        quantity={1}
                        title={product.name}
                        subtitle={product.description || 'No description'}
                        price={product.price}
                        deleteColor="red"
                        onRemove={() => onRemoveProduct(product.id)}
                    />
                ))
            ) : (
                <div className="p-6 text-center text-gray-600">No items selected.</div>
            )}

            <div className="max-w-md mx-auto bg-gray-200 p-4 rounded-b-md shadow-sm">
                {/* Totals */}
                <div className="space-y-2">
                    <div className="flex justify-between font-semibold text-gray-800">
                        <span>Sub Total:</span>
                        <span>£{subtotal.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between text-gray-700">
                        <span>Discounts:</span>
                        <span className="text-red-500">-£{discounts.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between text-gray-700">
                        <span>Delivery Fee:</span>
                        <span>£{deliveryFee.toFixed(2)}</span>
                    </div>
                </div>

                {/* Total to Pay */}
                <div className="my-4 bg-orange-400 text-white rounded-md px-4 py-2 flex justify-between items-center font-semibold text-lg">
                    <span>Total to pay</span>
                    <span className="text-2xl font-bold">£{totalToPay.toFixed(2)}</span>
                </div>

                {/* Dropdown + Coupon */}
                <div className="space-y-2">
                    <button className="w-full border rounded-full px-4 py-2 flex justify-between items-center text-gray-700">
                        <span>Choose your free item..</span>
                        <FaChevronDown />
                    </button>

                    <button className="w-full border rounded-full px-4 py-2 flex justify-between items-center text-gray-700">
                        <span>Apply Coupon Code here</span>
                        <FaArrowRight />
                    </button>
                </div>

                {/* Delivery & Collection */}
                <div className="flex justify-between mt-6 border-t pt-4 text-sm">
                    <div className="flex-1 flex flex-col items-center text-green-600">
                        <FaMotorcycle className="text-xl mb-1" />
                        <span className="font-semibold">Delivery</span>
                        <span className="text-gray-500 text-xs">Starts at 17:50</span>
                    </div>

                    <div className="w-px bg-gray-300 mx-4"></div>

                    <div className="flex-1 flex flex-col items-center text-gray-500">
                        <FaStore className="text-xl mb-1" />
                        <span className="font-semibold">Collection</span>
                        <span className="text-gray-500 text-xs">Starts at 16:50</span>
                    </div>
                </div>

                {/* Checkout Button */}
                <button
                    className="mt-6 w-full bg-green-700 hover:bg-green-800 transition duration-300 ease-in-out transform hover:scale-[1.02] text-white font-bold py-3 rounded-lg shadow-md focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2 active:scale-95"
                    onClick={handleOeder}
                >
                    🛒 Order Now
                </button>
            </div>
        </div>
    );
}

export default BreakFast;
