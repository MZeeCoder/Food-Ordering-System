'use client';

import { useState } from 'react';
import { ArrowRightIcon } from "@heroicons/react/20/solid";
import { IoArrowBackCircleSharp } from "react-icons/io5";

export default function PizzaToppingsSelector({ onBack, onNext }) {
  const MAX_SELECTION = 4;

  const [selected, setSelected] = useState([
    'Cheese',
    'Onions',
    'Chicken Tikka',
    'Tuna',
  ]);

  const handleToggle = (topping) => {
    const isSelected = selected.includes(topping);

    if (isSelected) {
      setSelected(selected.filter((item) => item !== topping));
    } else if (selected.length < MAX_SELECTION) {
      setSelected([...selected, topping]);
    }
  };

  const isChecked = (topping) => selected.includes(topping);

  const isDisabled = (topping) =>
    !isChecked(topping) && selected.length >= MAX_SELECTION;

  const toppingSections = [
    {
      title: 'Vegetable Toppings 🥕',
      toppings: [
        'Cheese',
        'Green peppers',
        'Tomato',
        'Mushrooms',
        'Sweetcorn',
        'Jalapeneos',
        'Olives',
        'Pineapples',
        'Onions',
      ],
    },
    {
      title: 'Meat Toppings 🍖',
      toppings: [
        'Chicken',
        'Beef',
        'Salami',
        'Pepperoni',
        'Chicken Tikka',
        'Fish',
      ],
    },
    {
      title: 'Seafood Toppings 🐟',
      toppings: ['Tuna', 'Anchovies', 'Prawns'],
    },
  ];

  return (
    <div className="bg-white p-6 rounded-lg max-w-4xl w-full shadow-lg ">
      <h2 className="text-xl font-semibold text-gray-800 flex justify-between items-center">
        Customise your chicken Pizza
        <span className="text-sm text-gray-600">{selected.length}/4 Selected</span>
      </h2>
      <p className="text-orange-500 font-medium mt-1">Please select up to 4 options free!</p>
      {toppingSections.map((section) => (
        <div className="mt-6" key={section.title}>
          <h3 className="bg-blue-900 text-white px-4 py-2 rounded-md text-base">
            {section.title}
          </h3>
          <div className="grid grid-cols-3 gap-3 mt-3 text-sm text-gray-800">
            {section.toppings.map((topping) => (
              <label
                key={topping}
                className={`flex items-center space-x-2 cursor-pointer ${isDisabled(topping) ? 'opacity-50 pointer-events-none' : ''
                  }`}
              >
                <input
                  type="checkbox"
                  checked={isChecked(topping)}
                  onChange={() => handleToggle(topping)}
                  className="accent-green-600"
                />
                <span>{topping}</span>
              </label>
            ))}
          </div>
        </div>
      ))}
      <div className="mt-8">
        <div className="text-lg font-bold text-orange-600 mb-1">
          Total to pay: <span>£127.90</span>
        </div>
        <p className="text-xs text-gray-600 mb-4">
          Delivery & Tax will be calculated in the next step
        </p>
        <div className="flex justify-between">
          <button
            className="bg-gray-200 hover:bg-gray-300 text-gray-800 font-medium px-4 py-2 rounded"
            onClick={onBack}
          >
            <span className="rounded-full w-6 h-6 ">
              <IoArrowBackCircleSharp className="w-7 h-7 inline-block mr-1" />
            </span>
            Take me back
          </button>

          <button
            className="flex bg-green-700 hover:bg-green-800 text-white font-semibold px-6 py-2 rounded gap-4"
            onClick={() => onNext(selected)}
            disabled={selected.length === 0}
          >
            <span className="bg-white text-green-700 rounded-full w-6 h-6 flex items-center justify-center text-sm">
              <ArrowRightIcon className="w-4 h-4" />
            </span>
            Next Step
          </button>
        </div>
      </div>
    </div>
  );
}
