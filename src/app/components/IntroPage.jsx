import React from "react";
import Image from "next/image";

function IntroPage() {
    return (
        <div>
            <div className="relative  flex flex-col m-5 lg:w-7xl lg:mx-auto md:w-2xl  lg:flex-row h-auto bg-gray-100 rounded-2xl overflow-hidden font-sans border border-gray-200">

                {/* Pizza image - only for large screens */}
                <Image
                    src="/images/homegirlPizza.png"
                    alt="Woman with pizza"
                    width={500}
                    height={500}
                    className="hidden lg:block absolute top-60 z-30 left-1/2 -translate-x-1/2 -translate-y-1/2 max-w-[500px] object-contain"
                />

                {/* Left section - always visible */}
                <div className="flex-1 flex flex-col justify-center items-start px-6 md:px-16 lg:px-20 space-y-6 py-10">
                    <p className="text-gray-600 text-base md:text-lg text-center lg:text-left w-full">
                        Order Restaurant food, takeaway and groceries.
                    </p>
                    <h1 className="text-3xl md:text-5xl font-extrabold leading-tight text-gray-900 text-center lg:text-left">
                        Feast Your Senses,
                        <br />
                        <span className="text-orange-500">Fast and Fresh</span>
                    </h1>
                    <p className="text-gray-500 text-sm md:text-base text-center lg:text-left w-full">
                        Enter a postcode to see what we deliver
                    </p>

                    {/* Search bar */}
                    <div className="flex w-full max-w-md h-12 rounded-full border border-gray-300 overflow-hidden mx-auto lg:mx-0">
                        <input
                            type="text"
                            placeholder="e.g. EC4R 3TE"
                            className="w-full px-6 py-4 text-gray-700 placeholder-gray-400 focus:outline-none"
                        />
                        <button className="bg-orange-500 text-white font-semibold px-6 hover:bg-orange-600 transition-colors duration-200">
                            Search
                        </button>
                    </div>
                </div>

                {/* Right section - hidden on mobile */}
                <div className="hidden lg:flex relative flex-1 items-center justify-center bg-orange-500 p-6 lg:p-0 overflow-hidden rounded-tl-[140px]">
                    <Image
                        src="/images/homegirlsNoodles.png"
                        alt="Woman with noodles"
                        width={300}
                        height={300}
                        className="absolute right-88 bottom-0 z-10 max-w-[350px] md:max-w-[450px] lg:max-w-[500px] object-contain"
                    />
                    {/* Order cards */}
                    <div className="absolute right-4 md:right-10 lg:right-16 top-1/2 -translate-y-1/2 z-20 flex flex-col gap-4">
                        {/* Step 1 */}
                        <div className="bg-white p-4 rounded-xl shadow-md w-[260px] flex flex-col">
                            <span className="text-sm font-bold">Order</span>
                            <p className="text-gray-800 font-medium">
                                We’ve Received your order!
                            </p>
                            <p className="text-gray-500 text-sm">
                                Awaiting Restaurant acceptance
                            </p>
                        </div>

                        {/* Step 2 */}
                        <div className="bg-white p-4 rounded-xl shadow-md w-[260px] flex flex-col">
                            <span className="text-sm font-bold">Order</span>
                            <p className="text-gray-800 font-medium">Order Accepted! ✅</p>
                            <p className="text-gray-500 text-sm">
                                Your order will be delivered shortly
                            </p>
                        </div>

                        {/* Step 3 */}
                        <div className="bg-white p-4 rounded-xl shadow-md w-[260px] flex flex-col">
                            <span className="text-sm font-bold">Order</span>
                            <p className="text-gray-800 font-medium">
                                Your rider’s nearby 🎉
                            </p>
                            <p className="text-gray-500 text-sm">
                                They’re almost there – get ready!
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default IntroPage;
