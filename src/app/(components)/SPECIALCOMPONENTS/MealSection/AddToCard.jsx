"use client";

import { IoMdClose } from "react-icons/io";

export default function AddToCard({ onClose }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div
        className="absolute inset-0 bg-black/50 backdrop-blur-sm"
        onClick={onClose}
      />
      <div className="relative z-10 bg-white rounded-xl shadow-xl max-w-3xl w-full p-6">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 bg-orange-500 hover:bg-orange-600 text-white w-8 h-8 rounded-full flex items-center justify-center"
        >
          <IoMdClose className="w-5 h-5" />
        </button>
        <div className="rounded-xl overflow-hidden">
          <img
            src="https://images.unsplash.com/photo-1601924582971-dbb94256a5c5"
            alt="Pizza"
            className="w-full h-40 object-cover"
          />
        </div>
        <div className="flex gap-2 text-sm text-gray-500 mt-3">
          <span>Special Offers</span>
          <span>&gt;</span>
          <span>Meal Deal 1</span>
          <span>&gt;</span>
          <span>Customise Pizza 1</span>
          <span>&gt;</span>
          <span className="font-semibold text-gray-800">Instructions</span>
        </div>
        <h2 className="text-lg font-semibold text-gray-800 mt-4">
          Customise your chicken Pizza
        </h2>
        <div className="mt-4">
          <div className="flex items-center gap-3">
            <img
              src="https://images.unsplash.com/photo-1601924582971-dbb94256a5c5"
              alt="Pizza Icon"
              className="w-12 h-12 rounded-full object-cover"
            />
            <span className="text-orange-500 font-bold text-lg">
              Add your special request
            </span>
          </div>

          <textarea
            placeholder="Write your special instructions here.."
            className="w-full mt-4 border border-gray-300 rounded-lg p-3 h-28 focus:outline-none focus:ring-2 focus:ring-orange-400"
          />
        </div>
        <div className="mt-6 flex items-center justify-between">
          <div>
            <button className="bg-orange-500 text-white px-4 py-2 rounded-md font-semibold">
              Total to pay £127.90
            </button>
            <p className="text-xs text-gray-500 mt-1">
              Delivery & Tax will be calculated in the next step
            </p>
          </div>
          <div className="flex gap-4">
            <button
              onClick={onClose}
              className="text-black font-medium hover:underline"
            >
              Take me back
            </button>
            <button className="bg-green-600 hover:bg-green-700 text-white px-6 py-2 rounded-md font-semibold">
              Add
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
