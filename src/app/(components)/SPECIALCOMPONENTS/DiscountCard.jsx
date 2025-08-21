import Image from "next/image";
import { FiPlus } from "react-icons/fi";

export default function DiscountCard({ title, subtitle, discount, image, width, height }) {
    return (
        <div
            className="relative rounded-xl  overflow-hidden shadow-lg"
            style={{ height: `${height}px`, width: `${width}px` }}
        >
            <Image
                src={image}
                alt={title}
                layout="fill"
                objectFit="cover"
                className="absolute"
            />

            {/* Dark overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent"></div>

            {/* Discount badge */}
            <div className="absolute top-3 right-3 bg-[#0a1931] text-white text-sm font-semibold px-3 py-1 rounded-lg">
                -{discount}%
            </div>

            {/* Text content */}
            <div className="absolute bottom-5 left-5 text-white">
                <p className="text-sm text-orange-300 font-medium">{subtitle}</p>
                <h2 className="text-xl font-bold">{title}</h2>
            </div>

            {/* Plus button */}
            <div className="absolute bottom-5 right-5 bg-white text-black p-2 rounded-full shadow-md cursor-pointer">
                <FiPlus size={18} />
            </div>
        </div>
    );
}
