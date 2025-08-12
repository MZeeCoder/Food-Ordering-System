"use client";
import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { FaUserCircle, FaShoppingCart, FaChevronDown, FaBars, FaTimes } from "react-icons/fa";

function Navbar() {
    const [menuOpen, setMenuOpen] = useState(false);

    // Navbar links
    const navLinks = [
        { label: "Home", href: "/" }, // <-- Goes to page.jsx in app folder
        { label: "Browse Menu", href: "/BrowseMenu" },
        { label: "Special Offers", href: "/SpecialOffers" },
        { label: "Restaurants", href: "/Restaurants" },
        { label: "Track Order", href: "/TrackOrder" }
    ];

    return (
        <div className="w-8xl mx-auto shadow-md">
            {/* Top Bar */}
            <div className="hidden lg:flex items-center justify-between bg-gray-100 p-4 px-10">
                {/* Offer */}
                <div className="flex items-center gap-2 text-sm">
                    <Image src="/images/starimg.png" alt="star" width={20} height={20} />
                    <p>
                        Get 5% Off your first order,
                        <span className="text-orange-500 font-bold ml-1">Promo: ORDER5</span>
                    </p>
                </div>

                {/* Location */}
                <div className="flex items-center gap-2 text-sm">
                    <Image src="/images/locationlogo.svg" alt="location" width={20} height={20} />
                    <p>
                        Regent Street, London
                        <Link href="#">
                            <span className="text-orange-500 font-medium ml-1">Change Location</span>
                        </Link>
                    </p>
                </div>

                {/* Cart */}
                <div className="flex items-center bg-green-600 text-white p-2 rounded-xl">
                    <div className="flex items-center gap-3 pr-4 border-r border-white">
                        <div className="bg-green-700 p-2 rounded-full">
                            <FaShoppingCart size={14} />
                        </div>
                        <span>23 Items</span>
                    </div>
                    <div className="flex items-center gap-3 px-4">
                        <span className="text-lg font-semibold">GBP 79.89</span>
                    </div>
                    <div className="pl-4">
                        <FaChevronDown size={20} />
                    </div>
                </div>
            </div>

            {/* Main Navbar */}
            <div className="flex items-center justify-between py-4 px-6 lg:px-10 bg-white relative">
                {/* Logo */}
                <Link href="/">
                    <Image src="/images/orderlogo.png" alt="Order Logo" width={150} height={50} />
                </Link>

                {/* Desktop Nav */}
                <nav className="hidden lg:block">
                    <ul className="flex items-center space-x-8 text-gray-600 font-medium">
                        {navLinks.map((link, idx) => (
                            <li key={idx}>
                                <Link href={link.href}>
                                    <div className="px-5 py-2 rounded-full hover:bg-orange-500 hover:text-white transition-colors duration-200">
                                        {link.label}
                                    </div>
                                </Link>
                            </li>
                        ))}
                    </ul>
                </nav>

                {/* Login/Signup (Desktop) */}
                <div className="hidden lg:block">
                    <button className="flex items-center gap-2 bg-slate-900 text-white px-6 py-2 rounded-full font-medium hover:opacity-90 transition-opacity">
                        <FaUserCircle className="text-orange-500 text-lg" />
                        Login/Signup
                    </button>
                </div>

                {/* Hamburger Menu (Mobile) */}
                <button
                    className="lg:hidden text-2xl text-gray-700"
                    onClick={() => setMenuOpen(!menuOpen)}
                >
                    {menuOpen ? <FaTimes /> : <FaBars />}
                </button>

                {/* Mobile Menu */}
                {menuOpen && (
                    <div className="absolute top-full left-0 w-full bg-white shadow-md z-50">
                        <ul className="flex flex-col text-gray-700 font-medium">
                            {navLinks.map((link, idx) => (
                                <li key={idx} className="border-b border-gray-200">
                                    <Link
                                        href={link.href}
                                        className="block px-5 py-3 hover:bg-orange-500 hover:text-white transition-colors"
                                        onClick={() => setMenuOpen(false)}
                                    >
                                        {link.label}
                                    </Link>
                                </li>
                            ))}
                            <li className="px-5 py-3">
                                <button className="flex items-center gap-2 w-full bg-slate-900 text-white px-6 py-2 rounded-full font-medium hover:opacity-90 transition-opacity">
                                    <FaUserCircle className="text-orange-500 text-lg" />
                                    Login/Signup
                                </button>
                            </li>
                        </ul>
                    </div>
                )}
            </div>
        </div>
    );
}

export default Navbar;
