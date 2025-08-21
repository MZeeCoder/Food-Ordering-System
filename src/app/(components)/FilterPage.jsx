import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchAllMeals, fetchFilters, setFilter, clearFilters } from '@/store/MealsSlice';

export default function FilterPage() {
    const dispatch = useDispatch();
    const { filteredMeals, status, options, filters } = useSelector((state) => state.meals);

    useEffect(() => {
        dispatch(fetchAllMeals());
        dispatch(fetchFilters());
    }, [dispatch]);

    const handleSearch = (e) => {
        dispatch(setFilter({ key: 'search', value: e.target.value }));
    };

    const handleSelectChange = (e, key) => {
        dispatch(setFilter({ key, value: e.target.value }));
    };
    const [currentPage, setCurrentPage] = useState(1);
    const itemsPerPage = 8; 

    useEffect(() => {
        dispatch(fetchAllMeals());
        dispatch(fetchFilters());
    }, [dispatch]);

    // Reset to page 1 when filters change
    useEffect(() => {
        setCurrentPage(1);
    }, [filters]);

    const totalPages = Math.ceil(filteredMeals.length / itemsPerPage);
    const startIndex = (currentPage - 1) * itemsPerPage;
    const currentMeals = filteredMeals.slice(startIndex, startIndex + itemsPerPage);

    // Pagination controls handlers
    const goToPage = (page) => {
        if (page < 1 || page > totalPages) return;
        setCurrentPage(page);
    };

    return (
        <div className="flex flex-col min-h-screen">
            <header className="p-4 bg-gray-100">
                <input
                    type="text"
                    placeholder="Search meals..."
                    value={filters.search || ''}
                    onChange={handleSearch}
                    className="w-full p-3 text-base border border-gray-300 rounded-md"
                />
            </header>

            {/* Filters for mobile: show below search bar */}
            <aside className="p-4 bg-gray-50 border-b border-gray-300 md:hidden">
                <h3 className="text-lg font-semibold mb-4">Filters</h3>

                <div>
                    <label className="block font-bold mb-1">Area</label>
                    <select
                        onChange={(e) => handleSelectChange(e, 'area')}
                        value={filters.area || ''}
                        className="w-full p-2 mb-4 border border-gray-300 rounded"
                    >
                        <option value="">All</option>
                        {options.areas?.map((area) => (
                            <option key={area.strArea} value={area.strArea}>
                                {area.strArea}
                            </option>
                        ))}
                    </select>
                </div>

                <div>
                    <label className="block font-bold mb-1">Category</label>
                    <select
                        onChange={(e) => handleSelectChange(e, 'category')}
                        value={filters.category || ''}
                        className="w-full p-2 mb-4 border border-gray-300 rounded"
                    >
                        <option value="">All</option>
                        {options.categories?.map((cat) => (
                            <option key={cat.strCategory} value={cat.strCategory}>
                                {cat.strCategory}
                            </option>
                        ))}
                    </select>
                </div>

                <div>
                    <label className="block font-bold mb-1">Ingredient</label>
                    <select
                        onChange={(e) => handleSelectChange(e, 'ingredient')}
                        value={filters.ingredient || ''}
                        className="w-full p-2 mb-4 border border-gray-300 rounded"
                    >
                        <option value="">All</option>
                        {options.ingredients?.slice(0, 50).map((ing) => (
                            <option key={ing.strIngredient} value={ing.strIngredient}>
                                {ing.strIngredient}
                            </option>
                        ))}
                    </select>
                </div>

                <button
                    onClick={() => dispatch(clearFilters())}
                    className="w-full py-2 px-4 bg-blue-950 text-white rounded hover:bg-blue-900 transition"
                >
                    Clear All Filters
                </button>
            </aside>

           
            <div className="flex flex-1">
                <aside className="hidden md:block w-[250px] p-4 bg-gray-50 border-r border-gray-300">
                    <h3 className="text-lg font-semibold">Filters</h3>

                    <div className="mt-4">
                        <label className="block mt-4 font-bold">Area</label>
                        <select
                            onChange={(e) => handleSelectChange(e, 'area')}
                            value={filters.area || ''}
                            className="w-full p-2 mt-2 border border-gray-300 rounded"
                        >
                            <option value="">All</option>
                            {options.areas?.map((area) => (
                                <option key={area.strArea} value={area.strArea}>
                                    {area.strArea}
                                </option>
                            ))}
                        </select>
                    </div>

                    <div>
                        <label className="block mt-4 font-bold">Category</label>
                        <select
                            onChange={(e) => handleSelectChange(e, 'category')}
                            value={filters.category || ''}
                            className="w-full p-2 mt-2 border border-gray-300 rounded"
                        >
                            <option value="">All</option>
                            {options.categories?.map((cat) => (
                                <option key={cat.strCategory} value={cat.strCategory}>
                                    {cat.strCategory}
                                </option>
                            ))}
                        </select>
                    </div>

                    <div>
                        <label className="block mt-4 font-bold">Ingredient</label>
                        <select
                            onChange={(e) => handleSelectChange(e, 'ingredient')}
                            value={filters.ingredient || ''}
                            className="w-full p-2 mt-2 border border-gray-300 rounded"
                        >
                            <option value="">All</option>
                            {options.ingredients?.slice(0, 50).map((ing) => (
                                <option key={ing.strIngredient} value={ing.strIngredient}>
                                    {ing.strIngredient}
                                </option>
                            ))}
                        </select>
                    </div>

                    <button
                        onClick={() => dispatch(clearFilters())}
                        className="mt-6 w-full py-2 px-4 bg-blue-950 text-white rounded hover:bg-blue-900 transition"
                    >
                        Clear All Filters
                    </button>
                </aside>

                {/* Content */}
                <section className="flex-1 p-4 grid gap-4 grid-cols-[repeat(auto-fill,minmax(220px,1fr))]">
                    {status === 'loading' && <p>Loading...</p>}
                    {filteredMeals?.length === 0 && status !== 'loading' && (
                        <p>No meals found.</p>
                    )}

                    {filteredMeals?.map((meal) => (
                        <div
                            key={meal.idMeal}
                            className="bg-white border border-gray-300 rounded-lg overflow-hidden text-center p-4 transition-shadow hover:shadow-md"
                        >
                            <img
                                src={meal.strMealThumb}
                                alt={meal.strMeal}
                                className="w-full h-[150px] object-cover rounded-md mb-2"
                            />
                            <h4 className="font-semibold">{meal.strMeal}</h4>
                            <p>
                                <strong>Area:</strong> {meal.strArea}
                            </p>
                            <p>
                                <strong>Category:</strong> {meal.strCategory}
                            </p>
                        </div>
                    ))}

                    {/* Pagination Controls */}
                    {totalPages > 1 && (
                        <nav className="w-300 mt-6 flex justify-center space-x-1">
                            <button
                                onClick={() => goToPage(currentPage - 1)}
                                disabled={currentPage === 1}
                                className={`px-3 py-1 rounded text-white ${currentPage === 1 ? 'bg-gray-400 cursor-not-allowed' : 'bg-gray-600 hover:bg-gray-700'}`}
                            >
                                Previous
                            </button>

                            {/* Show page numbers */}
                            {[...Array(totalPages)].map((_, i) => {
                                const pageNum = i + 1;
                                return (
                                    <button
                                        key={pageNum}
                                        onClick={() => goToPage(pageNum)}
                                        className={`px-3 py-1 rounded font-semibold ${pageNum === currentPage ? 'bg-yellow-400 text-black' : 'bg-gray-300 hover:bg-gray-400'}`}
                                    >
                                        {pageNum}
                                    </button>
                                );
                            })}

                            <button
                                onClick={() => goToPage(currentPage + 1)}
                                disabled={currentPage === totalPages}
                                className={`px-3 py-1 rounded text-white ${currentPage === totalPages ? 'bg-gray-400 cursor-not-allowed' : 'bg-gray-600 hover:bg-gray-700'}`}
                            >
                                Next
                            </button>
                        </nav>
                    )}
                </section>
            </div>
        </div>
    );
}
