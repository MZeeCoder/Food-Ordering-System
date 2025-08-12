import Image from "next/image";
import React from "react";

function PartnerCard({ image, badge, subTitle, title }) {
  return (
    <div className="relative w-full sm:max-w-sm rounded-xl overflow-hidden shadow-lg">
      {/* Background Image */}
      <div className="relative h-48 sm:h-64 w-full">
        <Image
          src={image}
          alt={title}
          layout="fill"
          objectFit="cover"
          priority
        />

        {/* Top Left Badge */}
        <div className="absolute top-1 left-1 bg-white text-black px-3 py-1 rounded-lg font-medium shadow-sm text-xs sm:text-sm">
          {badge}
        </div>
      </div>

      {/* Text Content */}
      <div className="absolute bottom-4 sm:bottom-6 left-4 sm:left-6 text-white max-w-[80%]">
        <p className="text-orange-400 text-xs sm:text-sm font-medium">{subTitle}</p>
        <h3 className="text-lg sm:text-2xl font-bold leading-tight">{title}</h3>

        {/* Button */}
        <button className="mt-3 sm:mt-4 bg-orange-500 text-white px-4 sm:px-5 py-1.5 sm:py-2 rounded-full font-medium hover:bg-orange-600 transition text-xs sm:text-base">
          Get Started
        </button>
      </div>
    </div>
  );
}

export default PartnerCard;
