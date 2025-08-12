import { FaBolt, FaRegClock } from "react-icons/fa";
import { LuClipboardList } from "react-icons/lu";

export default function InfoCard() {
    return (
        <div className="max-w-6xl mx-auto rounded-xl overflow-hidden shadow-lg flex flex-col lg:flex-row">

            {/* Delivery Information */}
            <div className="flex-1 bg-white p-6">
                <h2 className="flex items-center text-lg font-bold text-gray-900 mb-4">
                    <FaBolt className="text-amber-500 mr-2" /> Delivery information
                </h2>
                <ul className="space-y-1 text-sm text-gray-800">
                    <li><strong>Monday:</strong> 12:00 AM–3:00 AM, 8:00 AM–3:00 AM</li>
                    <li><strong>Tuesday:</strong> 8:00 AM–3:00 AM</li>
                    <li><strong>Wednesday:</strong> 8:00 AM–3:00 AM</li>
                    <li><strong>Thursday:</strong> 8:00 AM–3:00 AM</li>
                    <li><strong>Friday:</strong> 8:00 AM–3:00 AM</li>
                    <li><strong>Saturday:</strong> 8:00 AM–3:00 AM</li>
                    <li><strong>Sunday:</strong> 8:00 AM–12:00 AM</li>
                </ul>
                <p className="mt-2 text-sm text-gray-700">
                    <strong>Estimated time until delivery:</strong> 20 min
                </p>
            </div>

            {/* Contact Information */}
            <div className="flex-1 bg-white p-6 border-t lg:border-t-0 lg:border-l border-gray-200">
                <h2 className="flex items-center text-lg font-bold text-gray-900 mb-4">
                    <LuClipboardList className="text-amber-500 mr-2" /> Contact information
                </h2>
                <p className="text-sm text-gray-700 mb-4">
                    If you have allergies or other dietary restrictions, please contact the restaurant.
                    The restaurant will provide food-specific information upon request.
                </p>
                <p className="text-sm font-bold">Phone number</p>
                <p className="text-sm text-amber-500 mb-4">+934443-43</p>
                <p className="text-sm font-bold">Website</p>
                <a
                    href="http://mcdonalds.uk/"
                    target="_blank"
                    rel="noreferrer"
                    className="text-sm text-blue-600 underline break-words"
                >
                    http://mcdonalds.uk/
                </a>
            </div>

            {/* Operational Times */}
            <div className="flex-1 bg-gray-900 p-6 text-white">
                <h2 className="flex items-center text-lg font-bold mb-4">
                    <FaRegClock className="mr-2" /> Operational Times
                </h2>
                <ul className="space-y-1 text-sm">
                    <li><strong>Monday:</strong> 8:00 AM–3:00 AM</li>
                    <li><strong>Tuesday:</strong> 8:00 AM–3:00 AM</li>
                    <li><strong>Wednesday:</strong> 8:00 AM–3:00 AM</li>
                    <li><strong>Thursday:</strong> 8:00 AM–3:00 AM</li>
                    <li><strong>Friday:</strong> 8:00 AM–3:00 AM</li>
                    <li><strong>Saturday:</strong> 8:00 AM–3:00 AM</li>
                    <li><strong>Sunday:</strong> 8:00 AM–3:00 AM</li>
                </ul>
            </div>
        </div>
    );
}
