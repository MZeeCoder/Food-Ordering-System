import Image from 'next/image';
import { FaBicycle, FaStar } from 'react-icons/fa';
import { BiSolidInfoCircle } from 'react-icons/bi';

const RestaurantHero = () => {
    return (
        <div className='lg:w-7xl lg:mx-auto md:w-2xl mx-4 border rounded-xl bg-[#0F1121] text-white p-4 sm:p-6 lg:p-6 mt-4 lg:mt-5'>
            <div className="max-w-6xl mx-auto flex flex-col lg:flex-row items-center justify-between gap-6">
                {/* Text Content */}
                <div className="flex-1 w-full text-center sm:text-left">
                    {/* Status Tag */}
                    <div className="bg-orange-500 text-white text-sm font-semibold px-4 py-2 rounded-md w-fit mx-auto sm:mx-0">
                        ⏰ Open until 3:00 AM
                    </div>

                    {/* Subtitle */}
                    <p className="text-xs text-gray-400 mt-1">
                        Desi Flavours with a blend of Italian aesthetics!
                    </p>

                    {/* Title */}
                    <h2 className="text-xl sm:text-2xl md:text-3xl font-bold mt-2">
                        Tandoori Pizza London
                    </h2>

                    {/* Info Badges */}
                    <div className="flex flex-col sm:flex-row sm:items-center justify-center sm:justify-start gap-3 mt-4 text-sm">
                        <div className="flex items-center gap-2 px-4 py-2 bg-[#1A1C2E] text-white rounded-full w-fit mx-auto sm:mx-0">
                            <BiSolidInfoCircle className="text-lg" />
                            Minimum Order: 12 GBP
                        </div>
                        <div className="flex items-center gap-2 px-4 py-2 bg-[#1A1C2E] text-white rounded-full w-fit mx-auto sm:mx-0">
                            <FaBicycle className="text-lg" />
                            Delivery in 20–25 Minutes
                        </div>
                    </div>
                </div>

                {/* Image + Rating */}
                <div className="relative flex-1 w-full max-w-xs sm:max-w-sm md:max-w-md mt-6 lg:mt-0">
                    <div className="relative rounded-lg overflow-hidden shadow-lg w-full">
                        <Image
                            src="/images/restHero.png"
                            alt="Restaurant Hero"
                            width={400}
                            height={260}
                            className="rounded-md w-full h-auto object-cover"
                            priority
                        />

                        {/* Rating Badge */}
                        <div className="absolute top-3 left-3 sm:top-4 sm:left-4 bg-white text-black px-3 py-2 rounded-lg shadow-md text-sm w-20">
                            <div className="flex items-center gap-1 font-bold text-lg">
                                3.4 <FaStar className="text-yellow-400" />
                            </div>
                            <p className="text-xs text-gray-500 leading-tight">1,360 reviews</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default RestaurantHero;
