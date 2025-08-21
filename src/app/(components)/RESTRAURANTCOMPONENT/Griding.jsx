"use client"
import { useState } from 'react'
import HeaderBar from '../SPECIALCOMPONENTS/HeaderBar'
import MenuList from './MenuList'
import SmallHeaderBar from './SmallHeaderBar'
import Time from './Time'
import BreakFast from './BreakFastPage/BreakFast'
import DiscountCard from '../SPECIALCOMPONENTS/DiscountCard'
import PizzaFragments from './PizzaFragments'
import { useSelector } from 'react-redux'

function Griding() {
    const { items: products } = useSelector((state) => state.Product);
    const [selectedCategory, setSelectedCategory] = useState(null);

    const [selectedProducts, setSelectedProducts] = useState([]);


    const handleSelectProduct = (product) => {
        setSelectedProducts((prev) => {
            if (prev.find(p => p.id === product.id)) return prev;
            if (prev.length >= 4) return prev;
            return [...prev, product];
        });
    };
    const handleRemoveProduct = (productId) => {
        setSelectedProducts((prev) => prev.filter(p => p.id !== productId));
    };

    return (
        <div className="min-h-screen grid grid-cols-1 md:grid-cols-12 gap-4 p-4 bg-white">
            <div className="col-span-1 md:col-span-12">
                <HeaderBar />
            </div>
            <div className="block  md:hidden col-span-1">
                <div className=' pl-20'>
                    <MenuList onSelectCategory={(cat) => {
                        setSelectedCategory(cat);
                        setSelectedProducts([]); 
                    }} />
                </div>
            </div>
            <div className="hidden md:block md:col-span-2 md:row-span-1">
                <MenuList onSelectCategory={(cat) => {
                    setSelectedCategory(cat);
                    setSelectedProducts([]); // reset selected products on category change
                }} />
            </div>
            <div className="col-span-1 md:col-span-7 md:row-span-3">
                {selectedCategory ? (
                    <PizzaFragments
                        products={products}
                        selectedCategory={selectedCategory}
                        onSelectProduct={handleSelectProduct} 
                    />
                ) : (
                    <PizzaFragments
                        products={products}
                        selectedCategory="beauty"
                        onSelectProduct={handleSelectProduct}
                    />
                )}
            </div>
            <div className="col-span-1 md:col-span-3 md:row-span-3">
                <BreakFast
                    selectedProducts={selectedProducts}
                    onRemoveProduct={handleRemoveProduct}
                />
            </div>
            <div className="col-span-1 md:col-span-2 p-2">
                <DiscountCard
                    title="Free Dessert with Meal"
                    subtitle="Pizza Hut Central"
                    discount={10}
                    image="/images/icream.png"
                    weidth={300}
                    height={300}
                />
            </div>
        </div>
    )
}

export default Griding
