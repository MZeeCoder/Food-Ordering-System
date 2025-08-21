import Image from "next/image";
import React from "react";

function PartnerCard({ image, badge, subTitle, title }) {
  return (
    <div className="relative lg:mx-auto md:w-2xl mx-auto">
      {/* Background Image */}
      <div className=" h-full w-full">
        <Image
          src={image}
          alt={title}
          height={700}
          width={700}
        />

        {/* Top Left Badge */}
        <div className="absolute -top-0 left-20 h-10 bg-white text-black px-3 py-3 rounded-b-lg fnt-medium shadow-sm text-xs sm:text-sm">
          {badge}
        </div>
      </div>

      {/* Text Content */}
      <div className="absolute bottom-4 sm:bottom-6 left-4 sm:left-6 text-white max-w-[80%]">
        <p className="text-orange-400 text-xs sm:text-sm fnt-medium">{subTitle}</p>
        <h3 className="text-lg sm:text-2xl fnt-bold leading-tight">{title}</h3>

        {/* Button */}
        <button className="mt-3 sm:mt-4 bg-orange-500 text-white px-4 sm:px-5 py-1.5 sm:py-2 rounded-full fnt-medium hover:bg-orange-600 transition text-xs sm:text-base">
          Get Started
        </button>
      </div>

    </div>
  );
}

export default PartnerCard;


