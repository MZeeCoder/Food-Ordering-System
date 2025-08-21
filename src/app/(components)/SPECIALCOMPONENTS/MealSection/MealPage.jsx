"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import PizzaToppingsSelector from "./PizzaToppingsSelector";

export default function MealPage({ pro, id }) {
    const [count, setCount] = useState(0);
    const [isOpen, setIsOpen] = useState(false);
    setIsOpen(pro)
    // //////////////////////////////////////////////////////////////
    const [quantity, setQuantity] = useState(1);
    const [product, setProduct] = useState(null); // fixed typo: setPorduct -> setProduct

    useEffect(() => {
        const fetchData = async () => {
            try {
                const res = await fetch(`https://www.thecocktaildb.com/api/json/v1/1/lookup.php?i=${id}`);
                if (!res.ok) throw new Error(`HTTP error! Status: ${res.status}`);
                const data = await res.json();

                const drink = data.drinks?.[0];

                if (!drink) return;

                const formattedProduct = {
                    id: drink.idDrink,
                    name: drink.strDrink,
                    category: drink.strCategory,
                    instructions: drink.strInstructions,
                    image: drink.strDrinkThumb,
                    alcoholic: drink.strAlcoholic,
                    glass: drink.strGlass,
                    tittle: drink.strDrink
                };

                setProduct(formattedProduct);
            } catch (error) {
                console.error('Failed to fetch cocktail by ID:', error);
            }
        };

        fetchData();    
    }, [id]);

    const handleClick = () => setCount((prev) => prev + 1);
    const handleDecrementClick = () => setCount((prev) => Math.max(prev - 1, 0));

    // ✅ Return early while loading
    if (!product) {
        return <p className="text-center">Loading product...</p>;
    }

    const handleSubmit = (e) => {
        e.preventDefault()
        router.push('/PizzaToppingsSelector')
    }
    // //////////////////////////////////////////////////////////
    return (
        <div className="relative min-h-screen flex items-center justify-center bg-gray-100">
            {/* Modal overlay */}
            {isOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center">
                    {/* Background overlay (blur + dim) */}
                    <div
                        className="absolute inset-0 bg-black/50 backdrop-blur-sm"
                        onClick={() => setIsOpen(false)}
                    />

                    {/* Form container */}
                    <div className="relative bg-white rounded-xl p-6 w-full max-w-md shadow-lg z-10">

                        <form className="space-y-4">
                            <div className="flex justify-end gap-2">
                                <button
                                    type="button"
                                    onClick={() => setIsOpen(false)}
                                    className="px-4 py-2 bg-gray-300 rounded-lg"
                                >
                                    Cancel
                                </button>
                                <form onSubmit={handleSubmit}>
                                    <button type="submit" className="px-4 py-2 bg-blue-600 text-white rounded-lg">
                                        Next Step
                                    </button>
                                </form>
                            </div>

                        </form>
                    </div>
                </div>
            )}
        </div>
    );
}
