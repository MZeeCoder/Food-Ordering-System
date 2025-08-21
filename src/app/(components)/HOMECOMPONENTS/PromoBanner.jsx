import Image from "next/image";
import React from "react";
import { AiOutlineApple } from "react-icons/ai";
import { IoLogoGooglePlaystore } from "react-icons/io5";

function PromoBanner() {
  return (
    <div className="bg-white rounded-xl border border-white shadow-sm mx-4 md:mx-auto md:max-w-7xl lg:h-[450px]  lg:overflow-visible">
      <div className="flex flex-col lg:flex-row  items-center justify-between bg-gray-200 lg:mt-20 lg:bg-gray-200  lg:h-[370px]">

        {/* Image Section */}
        <div className="relative w-full lg:w-1/2 h-[250px] sm:h-[300px] md:h-[350px] lg:h-[370px] flex justify-center items-center bg-gray-200 lg:bg-transparent rounded-xl">
          <div className="relative h-full w-[80%] sm:w-[70%] md:w-[60%] lg:w-[90%] lg:absolute lg:-top-20 lg:h-[450px]">
            <Image
              src="/images/boygirlPhoto.png"
              alt="Ordering People"
              fill
              className="object-contain rounded-lg"
              priority
            />
          </div>
        </div>

        {/* Text Section */}
        <div className="flex flex-col items-center lg:items-start justify-center text-center lg:text-left w-full lg:w-1/2 p-4 sm:px-6 md:px-10 lg:px-4 py-6 space-y-4">
          <h2 className="tx-60 sm:tx-32 md:tx-36 fnt-bold leading-snug">
            Order<span className="text-orange-500">.uk</span>ing is more
          </h2>

          {/* Tagline */}
          <div className="inline-flex flex-wrap items-center justify-center lg:justify-start rounded-full bg-[#0B1437] px-3 py-1 md:px-4 md:py-2">
            <span className="text-[#FC8A06] px-3 py-1 fnt-bold tx-36  rounded-full  sm:text-xl md:text-2xl">
              Personalised
            </span>
            <span className="text-white px-3 py-1 fnt-bold tx-36  sm:text-xl md:text-2xl">
              & Instant
            </span>
          </div>

          {/* Paragraph */}
          <p className="text-black text-sm sm:text-base md:text-xl">
            Download the Order.uk app for faster ordering
          </p>

          {/* Buttons */}
          <div className="flex flex-wrap justify-center lg:justify-start gap-3 pt-2">
            <a
              href="#"
              className="flex items-center gap-2 bg-black text-white px-4 py-2 rounded-lg hover:bg-gray-800 transition text-sm md:text-base"
            >
              <AiOutlineApple size={24} /> App Store
            </a>
            <a
              href="#"
              className="flex items-center gap-2 bg-black text-white px-4 py-2 rounded-lg hover:bg-gray-800 transition text-sm md:text-base"
            >
              <IoLogoGooglePlaystore size={24} /> Google Play
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

export default PromoBanner;
