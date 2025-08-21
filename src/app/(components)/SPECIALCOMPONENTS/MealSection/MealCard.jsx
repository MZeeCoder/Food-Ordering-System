"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { ArrowRightIcon } from "@heroicons/react/20/solid";
import { IoMdCloseCircle } from "react-icons/io";
import { useRouter } from "next/navigation";
import PizzaToppingsSelector from "./PizzaToppingsSelector";

export default function MealCard({ id, isOpen, onClose }) {
  const [count, setCount] = useState(isOpen ? 1 : 0);
  const [product, setProduct] = useState(null);
  const [showToppings, setShowToppings] = useState(false);
  const [step, setStep] = useState(1);
  const router = useRouter();

  useEffect(() => {
    if (!id) return;

    const fetchData = async () => {
      try {
        const res = await fetch(
          `https://www.thecocktaildb.com/api/json/v1/1/lookup.php?i=${id}`
        );
        if (!res.ok) throw new Error(`HTTP error! Status: ${res.status}`);
        const data = await res.json();
        const drink = data.drinks?.[0];
        if (!drink) return;

        setProduct({
          id: drink.idDrink,
          name: drink.strDrink,
          category: drink.strCategory,
          instructions: drink.strInstructions,
          image: drink.strDrinkThumb,
          alcoholic: drink.strAlcoholic,
          glass: drink.strGlass,
          title: drink.strDrink,
        });
      } catch (error) {
        console.error("Failed to fetch cocktail by ID:", error);
      }
    };

    fetchData();
  }, [id]);

  const handleClick = () => setCount((prev) => prev + 1);
  const handleDecrementClick = () =>
    setCount((prev) => Math.max(prev - 1, 1));

  const handleSubmit = (e) => {
    e.preventDefault();
    setShowToppings(true);
    setStep(2);
  };

  // if (!isOpen) return null;

  if (!product) {
    return (
      <div className="fixed top-4 left-1/2 transform -translate-x-1/2 flex items-center gap-3 bg-white border border-gray-300 px-6 py-3 rounded-lg shadow-lg z-50">
        <div className="animate-spin rounded-full h-5 w-5 border-t-2 border-b-2 border-blue-600"></div>
        <span className="text-gray-700 font-medium">Loading product...</span>
      </div>
    );
  }

  return (
    <>
      {step === 1 && (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
          <div
            className="absolute inset-0 bg-black/50 backdrop-blur-sm"
            onClick={onClose}
          />
          <div className="relative z-10 flex flex-col bg-white rounded-lg shadow-lg w-full max-w-2xl p-6 space-y-4">
            <Image
              src="/images/mealheader.png"
              height={30}
              width={2100}
              alt="Meal Header"
              className="-mt-2 rounded-2xl shadow-gray-500"
            />
            <div>
              <p className="text-lg font-semibold text-gray-700">
                Please select your item
              </p>
            </div>
            <div className="flex flex-col mb-10">
              <form
                className="bg-gray-200 p-5 rounded-2xl"
                onSubmit={handleSubmit}
              >
                <div className="flex justify-around items-center gap-6">
                  <div className="relative w-20 h-20">
                    <Image
                      src={product.image}
                      alt={product.title}
                      fill
                      className="rounded-2xl object-cover"
                    />
                  </div>
                  <div className="flex-1">
                    <span className="text-2xl font-bold text-gray-900">
                      {product.title}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={handleDecrementClick}
                      className="w-8 h-8 rounded-full bg-black text-white text-lg flex items-center justify-center"
                    >
                      −
                    </button>
                    <div className="w-10 text-center bg-white text-black rounded-md">
                      {count}
                    </div>
                    <button
                      type="button"
                      onClick={handleClick}
                      className="w-8 h-8 rounded-full bg-black text-white text-lg flex items-center justify-center"
                    >
                      +
                    </button>
                  </div>
                </div>
                <div className="flex justify-around mt-6">
                  <button
                    type="button"
                    onClick={onClose}
                    className="bg-gray-300 hover:bg-gray-400 text-black font-medium px-4 py-2 rounded-lg flex items-center gap-2"
                  >
                    <IoMdCloseCircle className="w-6 h-6" />
                    Close
                  </button>
                  <button
                    type="submit"
                    className="bg-green-700 hover:bg-green-800 text-white font-semibold px-6 py-2 rounded flex items-center gap-2"
                  >
                    <span className="bg-white text-green-700 rounded-full w-6 h-6 flex items-center justify-center text-sm">
                      <ArrowRightIcon className="w-4 h-4" />
                    </span>
                    Next Step
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
      {step === 2 && (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
          <div
            className="absolute inset-0 bg-black/50 backdrop-blur-sm"
            onClick={onClose}
          />
          <div className="relative z-10 bg-white p-6 rounded-lg w-full max-w-4xl shadow-xl">
            <PizzaToppingsSelector
              onBack={() => setStep(1)}
              onNext={(selected) => {
              }}
            />
          </div>
        </div>
      )}
    </>
  );
}
