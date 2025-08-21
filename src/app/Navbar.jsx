"use client";
import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from 'next/navigation';
import {
    FaUserCircle,
    FaShoppingCart,
    FaChevronDown,
    FaBars,
    FaTimes,
} from "react-icons/fa";

function Navbar() {
    const [menuOpen, setMenuOpen] = useState(false);
    const currentPath = usePathname();
    const navLinks = [
        { label: "Home", href: "/" },
        { label: "Browse Menu", href: "/BrowseMenu" },
        { label: "Special Offers", href: "/SpecialOffers" },
        { label: "Restaurants", href: "/Restaurants" },
    ];

    return (
        <div className="lg:w-7xl lg:mx-auto md:w-2xl mx-4"> {/* mx-4 for mobile margin */}

            {/* Desktop promo & location bar */}
            <div className="hidden lg:flex h-[40px] items-center justify-between bg-gray-100 p-4 px-10">
                <div className="flex items-center gap-2 text-sm">
                    <Image src="/images/starimg.png" alt="star" width={20} height={20} />
                    <p className="fnt-medium tx-15 ">
                        Get 5% Off your first order,
                        <span className="text-orange-500 fnt-bold  ml-1">Promo: ORDER5</span>
                    </p>
                </div>
                <div className="flex items-center gap-2 text-sm">
                    <Image src="/images/locationlogo.svg" alt="location" width={20} height={20} />
                    <p className="fnt-medium text-15">
                        Regent Street, London
                        <Link href="#">
                            <span className="text-orange-500 fnt-bold ml-1">Change Location</span>
                        </Link>
                    </p>
                </div>
                <div className="flex items-center h-[40px] bg-green-600 text-white p-2 rounded-xl">
                    <div className="flex items-center gap-3 pr-4 border-r border-white">
                        <div className="bg-green-700 p-2 rounded-full">
                            <FaShoppingCart size={14} />
                        </div>
                        <span>23 Items</span>
                    </div>
                    <div className="flex items-center gap-3 px-4">
                        <span className="text-lg fnt-semibold">GBP 79.89</span>
                    </div>
                    <div className="pl-4">
                        <FaChevronDown size={20} />
                    </div>
                </div>
            </div>

            {/* Main navbar */}
            <div className="flex justify-between mt-8 relative">
                <div>
                    <Link href="/">
                        <Image
                            src="/images/orderlogo.png"
                            alt="Order Logo"
                            width={150}
                            height={50}
                        />
                    </Link>
                </div>

                <nav className="hidden lg:block">
                    <ul className="flex items-center space-x-8 text-gray-600 fnt-medium">
                        {navLinks.map((link, idx) => (
                            <li key={idx}>
                                <Link href={link.href}>
                                    <div
                                        className={`fnt-medium tx-18 text-black px-2 pb-1 border-b-2 transition-all duration-200 ${currentPath === link.href
                                            ? "border-orange-400"
                                            : "border-transparent hover:border-orange-300"
                                            }`}
                                    >
                                        {link.label}
                                    </div>
                                </Link>
                            </li>
                        ))}
                    </ul>
                </nav>

                <div className="hidden lg:block">
                    <button className="flex items-center gap-2 bg-slate-900 text-white px-6 py-2 rounded-full fnt-medium hover:opacity-90 transition-opacity">
                        <FaUserCircle className="text-orange-500 text-lg" />
                        Login/Signup
                    </button>
                </div>

                {/* Mobile menu button */}
                <button
                    className="lg:hidden text-2xl text-gray-700"
                    onClick={() => setMenuOpen(!menuOpen)}
                >
                    {menuOpen ? <FaTimes /> : <FaBars />}
                </button>

                {/* Mobile menu dropdown */}
                {menuOpen && (
                    <div className="absolute top-full left-0 w-full bg-white shadow-md z-50">
                        <ul className="flex flex-col text-gray-700 fnt-medium">
                            {navLinks.map((link, idx) => {
                                const isActive = currentPath === link.href;
                                return (
                                    <li
                                        key={idx}
                                        className={`border-b border-gray-200 ${isActive ? "bg-orange-100 fnt-semibold" : ""
                                            }`}
                                    >
                                        <Link
                                            href={link.href}
                                            className="block px-5 py-3 hover:bg-orange-500 hover:text-white transition-colors"
                                            onClick={() => setMenuOpen(false)}
                                        >
                                            {link.label}
                                        </Link>
                                    </li>
                                );
                            })}

                        </ul>
                    </div>
                )}

            </div>
            {/* Mobile top bar */}
            <div className="lg:hidden flex flex-col max-w-[400] mx-auto m-5 border border-gray-300 pb-2">
                <div className="flex items-end justify-end py-2 gap-2">
                    <div className="flex  bg-green-600 text-white p-2 rounded-xl">
                        <div className="flex items-center gap-3 pr-4 border-r border-white">
                            <div className="bg-green-700 p-2 rounded-full">
                                <FaShoppingCart size={14} />
                            </div>
                            <span>23 Items</span>
                        </div>
                        <div className="flex items-center gap-3 px-4 fnt-semibold">
                            GBP 79.89
                        </div>
                        <div>
                            <FaChevronDown size={20} />
                        </div>
                    </div>
                </div>

                <div className="flex items-center gap-2 text-xs mt-1">
                    <Image
                        src="/images/locationlogo.svg"
                        alt="location"
                        width={15}
                        height={15}
                    />
                    <p className="text-gray-700 truncate">
                        Luton Street, N4G-00....
                    </p>
                </div>
            </div>
        </div>
    );
}

export default Navbar;
