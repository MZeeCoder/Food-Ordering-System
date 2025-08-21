import { FiSearch } from 'react-icons/fi';

const HeaderBar = () => {
    return (
        <div className="lg:w-7xl lg:mx-auto md:w-2xl mx-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mt-4">
            {/* Heading */}
            <h2 className="text-lg sm:text-xl font-bold text-center sm:text-left">
                All Offers from McDonald’s East London
            </h2>

            {/* Search Input */}
            <div className="relative w-full sm:w-72 md:w-96">
                <input
                    type="text"
                    placeholder="Search from menu..."
                    className="pl-10 pr-4 py-2 w-full rounded-full border border-gray-300 focus:outline-none focus:ring-2 focus:ring-orange-400"
                />
                <FiSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500" />
            </div>
        </div>
    );
};

export default HeaderBar;
