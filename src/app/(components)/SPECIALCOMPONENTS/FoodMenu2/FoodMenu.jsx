"use client";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import ProductCard from "./ProductCard";
import { fetchCocktails } from "@/store/ColdrinkSlice";
import MealCard from "@/app/(components)/SPECIALCOMPONENTS/MealSection/MealCard";

function FoodMenu() {
    const dispatch = useDispatch();
    const { items: cocktails, loading, error } = useSelector(
        (state) => state.Coldrinks
    );
    const [products, setProducts] = useState([]);
    const [selectedId, setSelectedId] = useState(null); // store modal cocktail id
    const [modalOpen, setModalOpen] = useState(false);

    useEffect(() => {
        dispatch(fetchCocktails());
    }, [dispatch]);

    useEffect(() => {
        if (cocktails.length > 0) {
            const coldDrinkProducts = cocktails.map((item) => {
                const words = item.instructions?.split(" ") || [];
                const shortDescription = words.slice(0, 10).join(" ");
                const description =
                    words.length > 10 ? shortDescription + "..." : shortDescription;

                return {
                    id: item.id,
                    name: item.name,
                    description,
                    price: "Price N/A",
                    image: item.image,
                };
            });
            setProducts(coldDrinkProducts);
        }
    }, [cocktails]);

    if (loading) return <p className="text-center mt-10">Loading...</p>;
    if (error) return <p className="text-center mt-10 text-red-600">{error}</p>;
    if (products.length === 0)
        return <p className="text-center mt-10">No products available.</p>;

    return (
        <div className="lg:w-7xl lg:mx-auto  md:w-2xl  flex flex-wrap justify-between items-center  gap-3">
            {products.map((item) => (
                <div
                    key={item.id}
                    onClick={() => {
                        setSelectedId(item.id);
                        setModalOpen(true);
                    }}
                >
                    <ProductCard
                        title={item.name}
                        description={item.description}
                        price={item.price}
                        image={item.image}
                    />
                </div>
            ))}

            {/* MealCard modal */}
            {modalOpen && (
                <MealCard
                    id={selectedId}
                    isOpen={modalOpen}
                    onClose={() => setModalOpen(false)}
                />
            )}
        </div>
    );
}

export default FoodMenu;
