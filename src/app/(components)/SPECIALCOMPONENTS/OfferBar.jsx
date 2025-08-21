'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import { HiOutlineChevronDown } from 'react-icons/hi';
import { FaUtensils } from 'react-icons/fa';

const OfferBar = () => {
    const pathname = usePathname();
    const [isOpen, setIsOpen] = useState(false);

    const navItems = [
        { label: 'Offers', href: '#' },
        { label: 'Burgers', href: '#' },
        { label: 'Fries', href: '#' },
        { label: 'Snacks', href: '#' },
        { label: 'Salads', href: '#' },
        { label: 'Cold drinks', href: '#' },
        { label: 'Happy Meal', href: '#' },
        { label: 'Desserts', href: '#' },
        { label: 'Hot drinks', href: '#' },
        { label: 'Sauces', href: '#' },
        { label: 'Orbit', href: '#' },
    ];

    return (
        <nav className="lg:w-7xl lg:mx-auto md:w-2xl mx-4 mt-10 mb-20 ">
            <div className="flex justify-between items-center border border-gray-300 rounded-xl px-4 py-3 md:hidden cursor-pointer" onClick={() => setIsOpen(!isOpen)}>
                <div className="flex items-center gap-2 font-semibold text-[#0F1121]">
                    <FaUtensils className="text-xl" />
                    <span>Menu</span>
                </div>
                <HiOutlineChevronDown className={`text-gray-600 text-lg transition-transform ${isOpen ? 'rotate-180' : ''}`} />
            </div>
            {isOpen && (
                <div className="flex flex-wrap gap-2 mt-4 md:hidden">
                    {navItems.map((item) => (
                        <Link
                            key={item.href}
                            href={item.href}
                            className={`text-white font-semibold px-4 py-2 rounded-full bg-orange-500 hover:bg-orange-600 transition ${pathname === item.href ? 'bg-[#000028]' : ''}`}
                        >
                            {item.label}
                        </Link>
                    ))}
                </div>
            )}
            <div className="hidden md:flex justify-center items-center space-x-4 bg-orange-500 px-4 py-3 rounded-xl mt-4 md:mt-0 overflow-x-auto">
                {navItems.map((item) => (
                    <Link
                        key={item.href}
                        href={item.href}
                        className={`text-white font-semibold px-4 py-2 rounded-full hover:bg-blue-950 transition ${pathname === item.href ? 'bg-[#000028]' : ''}`}
                    >
                        {item.label}
                    </Link>
                ))}
            </div>
        </nav>
    );
};

export default OfferBar;
