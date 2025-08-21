import React from "react";
import Image from "next/image";

function IntroPage() {
    return (
        <div className="lg:w-7xl lg:mx-auto md:w-2xl mx-4 "> {/* Changed here */}
            <div className="bg-[#E2E2E2] rounded-2xl overflow-hidden fnt-sans border border-gray-200 mt-5 ">
                <div className="relative flex flex-col lg:h-[460px] sm:h-[283px] m-5 lg:w-7xl lg:mx-auto md:w-2xl lg:flex-row">

                    {/* Pizza image - only for large screens */}
                    <Image
                        src="/images/homegirlPizza.png"
                        alt="Woman with pizza"
                        width={600}
                        height={600}
                        className="hidden lg:block absolute top-85 z-30 left-1/2 -translate-x-1/2 -translate-y-1/2 h-full max-w-[600px] object-contain"
                    />

                    {/* Left section - always visible */}
                    <div className="flex-1 flex flex-col fnt-poppins-nrm justify-center items-start px-6 md:px-16 lg:px-20 space-y-2 py-10">
                        <p className="text-[#03081F] md:text-lg text-center fnt-regular lg:text-left w-full">
                            Order Restaurant food, takeaway and groceries.
                        </p>
                        <h1 className="fnt-semibold tx-54 md:text-5xl  leading-tight text-[#03081F]  text-center lg:text-left">
                            Feast Your Senses,
                            <br />
                            <span className="text-orange-500">Fast and Fresh</span>
                        </h1>
                        <p className="text-[#03081F] fnt-regular tx-13 md:text-base text-center lg:text-left w-full">
                            Enter a postcode to see what we deliver
                        </p>

                        {/* Search bar */}
                        <div className="flex max-w-md h-12 rounded-full border border-gray-300 overflow-hidden mx-auto lg:mx-0">
                            <input
                                type="text"
                                placeholder="e.g. EC4R 3TE"
                                className="w-full px-6 py-4 text-gray-700 placeholder-gray-400 focus:outline-none"
                            />
                            <button className="bg-orange-500 text-[#FFFFFF] fnt-bold tx-16 px-6 hover:bg-orange-600 transition-colors duration-200">
                                Search
                            </button>
                        </div>
                    </div>

                    {/* Right section - hidden on mobile */}
                    <div className="hidden lg:flex relative flex-1 items-center lg:h-[480px] justify-center bg-orange-500 p-6 lg:p-0 overflow-visible rounded-tl-[400px]">
                        <Image
                            src="/images/homegirlsNoodles.png"
                            alt="Woman with noodles"
                            width={300}
                            height={300}
                            className="absolute right-80 h-80 bottom-0 z-10 max-w-[350px] md:max-w-[450px] lg:max-w-[500px] object-contain"
                        />
                        {/* Order cards */}
                        <div className="absolute right-4 md:right-10 lg:right-16 top-1/2 -translate-y-1/2 z-20 flex flex-col gap-4">
                            {/* Step 1 */}
                            <div>
                                <h1 className="text-end text-3xl px-5 -mb-2 text-white fnt-bold">1</h1>
                                <div className="bg-white p-4 rounded-xl shadow-md w-[260px] flex flex-col">
                                    <span className="text-sm fnt-bold">Order</span>
                                    <p className="text-black fnt-semibold tx-12">
                                        We’ve Received your order!
                                    </p>
                                    <p className="text-black fnt-regular tx-12">
                                        Awaiting Restaurant acceptance
                                    </p>
                                </div>
                            </div>

                            {/* Step 2 */}
                            <div>
                                <h1 className="text-end text-3xl px-5 -mb-2 text-white fnt-bold">2</h1>
                                <div className="bg-white p-4 rounded-xl shadow-md w-[260px] flex flex-col">
                                    <span className="text-sm fnt-bold">Order</span>
                                    <p className="text-black fnt-semibold tx-12">Order Accepted! ✅</p>
                                    <p className="text-black fnt-regular tx-12">
                                        Your order will be delivered shortly
                                    </p>
                                </div>
                            </div>

                            {/* Step 3 */}
                            <div>
                                <h1 className="text-end text-3xl px-5 -mb-2 text-white fnt-bold">3</h1>
                                <div className="bg-white p-4 rounded-xl shadow-md w-[260px] flex flex-col">
                                    <h1></h1>
                                    <span className="text-sm fnt-bold">Order</span>
                                    <p className="text-black fnt-semibold tx-12">
                                        Your rider’s nearby 🎉
                                    </p>
                                    <p className="text-black fnt-regular tx-12">
                                        They’re almost there – get ready!
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default IntroPage;
