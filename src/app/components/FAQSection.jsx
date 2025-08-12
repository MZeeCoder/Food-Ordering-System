"use client";
import Image from "next/image";
import React, { useState } from "react";

function FAQSection() {
    const [active, setActive] = useState(0);

    const questions = [
        "How does Order.UK work?",
        "What payment methods are accepted?",
        "Can I track my order in real-time?",
        "Are there any special discounts or promotions available?",
        "Is Order.UK available in my area?",
    ];

    return (
        <div className="lg:w-7xl lg:mx-auto bg-gray-100 py-10">
            <div className="max-w-6xl mx-auto px-4">
                {/* Heading */}
                <h2 className="text-2xl md:text-3xl font-bold mb-6">
                    Know more about us!
                </h2>

                {/* Tabs */}
                <div className="flex flex-wrap gap-4 mb-8">
                    <button className="px-5 py-2 border border-orange-500 rounded-full font-medium text-black hover:bg-orange-500 hover:text-white transition">
                        Frequent Questions
                    </button>
                    <button className="px-5 py-2 border border-orange-500 rounded-full font-medium text-black hover:bg-orange-500 hover:text-white transition">
                        Who we are?
                    </button>
                    <button className="px-5 py-2 border border-orange-500 rounded-full font-medium text-black hover:bg-orange-500 hover:text-white transition">
                        Partner Program
                    </button>
                    <button className="px-5 py-2 border border-orange-500 rounded-full font-medium text-black hover:bg-orange-500 hover:text-white transition">
                        Help & Support
                    </button>
                </div>

                {/* Main Box */}
                <div className="bg-white md:bg-white rounded-xl shadow-sm flex flex-col md:flex-row gap-0 md:gap-6 overflow-hidden">
                    {/* Left Questions */}
                    <div className="flex flex-col gap-4 w-full md:w-1/3 p-6 bg-white">
                        {questions.map((q, idx) => (
                            <button
                                key={idx}
                                onClick={() => setActive(idx)}
                                className={`px-4 py-3 text-left rounded-full font-medium ${active === idx
                                    ? "bg-orange-500 text-white"
                                    : "bg-transparent text-black hover:bg-orange-100"
                                    }`}
                            >
                                {q}
                            </button>
                        ))}
                    </div>

                    {/* Right Content */}
                    <div className="flex-1 flex flex-col gap-6 p-6 bg-[#0b0d39]">
                        {/* Steps */}
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                            <div className="bg-white rounded-lg p-4 text-center">
                                <Image
                                    src="/images/orderfood.png"
                                    alt="Place Order"
                                    width={60}
                                    height={60}
                                    className="mx-auto"
                                />
                                <h3 className="font-bold mt-2">Place an Order!</h3>
                                <p className="text-sm text-gray-600">
                                    Place order through our website or Mobile app
                                </p>
                            </div>

                            <div className="bg-white rounded-lg p-4 text-center">
                                <Image
                                    src="/images/food.png"
                                    alt="Track Progress"
                                    width={60}
                                    height={60}
                                    className="mx-auto"
                                />
                                <h3 className="font-bold mt-2">Track Progress</h3>
                                <p className="text-sm text-gray-600">
                                    You can track your order status with delivery time
                                </p>
                            </div>

                            <div className="bg-white rounded-lg p-4 text-center">
                                <Image
                                    src="/images/order.png"
                                    alt="Get Order"
                                    width={60}
                                    height={60}
                                    className="mx-auto"
                                />
                                <h3 className="font-bold mt-2">Get your Order!</h3>
                                <p className="text-sm text-gray-600">
                                    Receive your order at a lighting fast speed!
                                </p>
                            </div>
                        </div>

                        {/* Description */}
                        <p className="text-white text-sm mt-2 text-center sm:text-left">
                            Order.UK simplifies the food ordering process. Browse through our
                            diverse menu, select your favorite dishes, and proceed to
                            checkout. Your delicious meal will be on its way to your doorstep
                            in no time!
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default FAQSection;
