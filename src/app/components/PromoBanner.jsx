import Image from "next/image";
import React from "react";
import { AiOutlineApple } from "react-icons/ai";
import { IoLogoGooglePlaystore } from "react-icons/io5";

function PromoBanner() {
  return (
    <div className="relative max-w-6xl mx-auto bg-gray-100 rounded-xl overflow-hidden shadow-sm px-6 py-8 md:px-12 md:py-10 flex flex-col-reverse md:flex-row items-center md:items-end justify-between gap-6">

      {/* Left: Text */}
      <div className="flex flex-col items-center md:items-start text-center md:text-left w-full md:w-1/2">
        <h2 className="text-2xl md:text-4xl font-bold leading-snug">
          Order<span className="text-orange-500">.uk</span>ing is more
        </h2>

        {/* Pill background */}
        <div className="mt-2 inline-flex flex-wrap items-center justify-center rounded-full bg-[#0B1437] px-3 py-1 md:px-4 md:py-2">
          <span className="bg-orange-500 text-white px-3 py-1 rounded-full font-semibold text-sm md:text-base">
            Personalised
          </span>
          <span className="text-white px-3 font-semibold text-sm md:text-base">
            & Instant
          </span>
        </div>

        <p className="mt-4 text-gray-600 text-sm md:text-base">
          Download the Order.uk app for faster ordering
        </p>

        {/* App Store Buttons */}
        <div className="mt-4 flex flex-wrap justify-center md:justify-start gap-3">
          <a
            href="#"
            className="flex items-center gap-2 bg-black text-white px-4 py-2 rounded-lg hover:bg-gray-800 transition text-sm md:text-base"
          >
            <AiOutlineApple size={20} /> App Store
          </a>
          <a
            href="#"
            className="flex items-center gap-2 bg-black text-white px-4 py-2 rounded-lg hover:bg-gray-800 transition text-sm md:text-base"
          >
            <IoLogoGooglePlaystore size={20} /> Google Play
          </a>
        </div>
      </div>

      {/* Right: Image */}
      <div className="relative w-full md:w-1/2 flex justify-center md:justify-end">
        <Image
          src="/images/boygirlPhoto.png"
          alt="Ordering People"
          width={380}
          height={320}
          className="object-contain drop-shadow-lg"
          priority
        />
      </div>
    </div>
  );
}

export default PromoBanner;
