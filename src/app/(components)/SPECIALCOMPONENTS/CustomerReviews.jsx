"use client";
import React, { useState } from "react";
import { FaStar, FaRegStar } from "react-icons/fa";
import { MdLocationOn } from "react-icons/md";
import { BsFillCalendarDateFill } from "react-icons/bs";
import { IoIosArrowBack, IoIosArrowForward } from "react-icons/io";

const reviews = [
    {
        id: 1,
        name: "St dix",
        location: "South London",
        date: "24th September, 2023",
        rating: 5,
        review:
            "The positive aspect was undoubtedly the efficiency of the service. The queue moved quickly, the staff was friendly, and the food was up to the usual McDonald's standard – hot and satisfying.",
        img: "https://via.placeholder.com/50",
    },
    {
        id: 2,
        name: "St dix",
        location: "South London",
        date: "24th September, 2023",
        rating: 5,
        review:
            "The positive aspect was undoubtedly the efficiency of the service. The queue moved quickly, the staff was friendly, and the food was up to the usual McDonald's standard – hot and satisfying.",
        img: "https://via.placeholder.com/50",
    },
    {
        id: 3,
        name: "St dix",
        location: "South London",
        date: "24th September, 2023",
        rating: 5,
        review:
            "The positive aspect was undoubtedly the efficiency of the service. The queue moved quickly, the staff was friendly, and the food was up to the usual McDonald's standard – hot and satisfying.",
        img: "https://via.placeholder.com/50",
    },

];

export default function CustomerReviews() {
    const [start, setStart] = useState(0);
    const visibleReviews = reviews.slice(start, start + 3);

    const next = () => {
        if (start < reviews.length - 3) setStart(start + 1);
    };
    const prev = () => {
        if (start > 0) setStart(start - 1);
    };

    return (
        <div className="lg:w-full lg:mx-auto md:w-2xl mt-10 border border-white rounded-xl bg-gray-200 flex justify-between  ">
            <div className="lg:w-7xl lg:mx-auto md:w-2xl">
                <h2 className="text-2xl font-bold  mb-6">Customer Reviews</h2>

                <div className="flex items-center gap-4">
                    <button
                        onClick={prev}
                        className="bg-orange-500 text-white p-2 rounded-full hover:bg-orange-600"
                    >
                        <IoIosArrowBack />
                    </button>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 flex-1">
                        {visibleReviews.map((review) => (
                            <div
                                key={review.id}
                                className="bg-gray-50 p-4 rounded shadow-sm "
                            >
                                <div className="flex items-center gap-3 mb-2">
                                    <img
                                        src={review.img}
                                        alt={review.name}
                                        className="w-10 h-10 rounded-full"
                                    />
                                    <div>
                                        <h3 className="font-semibold">{review.name}</h3>
                                        <div className="flex items-center text-sm text-gray-500">
                                            <MdLocationOn className="mr-1 text-orange-500" />
                                            {review.location}
                                        </div>
                                        <div className="flex items-center text-sm text-gray-500">
                                            <BsFillCalendarDateFill className="mr-1 text-orange-500" />
                                            {review.date}
                                        </div>
                                    </div>
                                </div>
                                <div className="flex items-center text-yellow-500 mb-2">
                                    {[...Array(5)].map((_, i) =>
                                        i < review.rating ? <FaStar key={i} /> : <FaRegStar key={i} />
                                    )}
                                </div>
                                <p className="text-sm text-gray-700">{review.review}</p>
                            </div>
                        ))}
                    </div>

                    <button
                        onClick={next}
                        className="bg-orange-500 text-white p-2 rounded-full hover:bg-orange-600"
                    >
                        <IoIosArrowForward />
                    </button>
                </div>

                <div className="text-center mt-8">
                    <div className="text-3xl font-bold">3.4</div>
                    <div className="flex justify-center text-yellow-500">
                        {[...Array(3)].map((_, i) => (
                            <FaStar key={i} />
                        ))}
                        <FaRegStar />
                        <FaRegStar />
                    </div>
                    <p className="text-sm text-gray-500">1,300 reviews</p>
                </div>
            </div>
        </div>
    );
}
