import React from 'react';
import { AiFillApple } from "react-icons/ai";
import { FaGooglePlay } from "react-icons/fa";
import { FaFacebookF, FaInstagram, FaTiktok, FaSnapchatGhost } from "react-icons/fa";
import Image from 'next/image';

function Footer() {
    return (
        <footer className="bg-gray-100">
            <div className="max-w-7xl mx-auto py-10 px-6 grid grid-cols-1 md:grid-cols-4 gap-8">

                {/* Left section */}
                <div>
                    <Image
                        src='/images/orderlogo.png'
                        alt='logo'
                        width={100}
                        height={100}
                    />

                    {/* App Store Buttons */}
                    <div className="flex flex-col sm:flex-row sm:space-x-2 mt-4 space-y-2 sm:space-y-0">
                        <a
                            href="#"
                            className="flex items-center bg-black text-white px-4 py-2 rounded-lg hover:opacity-80"
                        >
                            <AiFillApple size={24} className="mr-2" />
                            <div>
                                <p className="text-xs leading-none">Download on the</p>
                                <p className="font-semibold text-sm">App Store</p>
                            </div>
                        </a>
                        <a
                            href="#"
                            className="flex items-center bg-black text-white px-4 py-2 rounded-lg hover:opacity-80"
                        >
                            <FaGooglePlay size={20} className="mr-2" />
                            <div>
                                <p className="text-xs leading-none">Get it on</p>
                                <p className="font-semibold text-sm">Google Play</p>
                            </div>
                        </a>
                    </div>

                    <p className="mt-4 text-sm text-gray-600">
                        Company # 490039~445, Registered with House of companies.
                    </p>
                </div>

                {/* Middle section */}
                <div>
                    <h3 className="font-semibold mb-4">Get Exclusive Deals in your Inbox</h3>
                    <form className="flex  lg:w-full max-w-sm sm:w-1">
                        <input
                            type="email"
                            placeholder="youremail@gmail.com"
                            className="flex-1 w-full px-4 py-2 rounded-l-full bg-gray-200 focus:outline-none"
                        />
                        <button
                            type="submit"
                            className="px-6 py-2 bg-orange-500 text-white rounded-r-full hover:bg-orange-600"
                        >
                            Subscribe
                        </button>
                    </form>
                    <p className="text-xs text-gray-500 mt-2">
                        We won’t spam, read our <a href="#" className="underline">email policy</a>.
                    </p>

                    {/* Social icons */}
                    <div className="flex  space-x-4 mt-4 text-gray-700 text-xl">
                        <a href="#"><FaFacebookF /></a>
                        <a href="#"><FaInstagram /></a>
                        <a href="#"><FaTiktok /></a>
                        <a href="#"><FaSnapchatGhost /></a>
                    </div>
                </div>

                {/* Legal Pages */}
                <div className='ml-15'>
                    <h3 className="font-semibold mb-4">Legal Pages</h3>
                    <ul className="space-y-2 text-sm">
                        <li><a href="#" className="hover:underline">Terms and conditions</a></li>
                        <li><a href="#" className="hover:underline">Privacy</a></li>
                        <li><a href="#" className="hover:underline">Cookies</a></li>
                        <li><a href="#" className="hover:underline">Modern Slavery Statement</a></li>
                    </ul>
                </div>

                {/* Important Links */}
                <div>
                    <h3 className="font-semibold mb-4">Important Links</h3>
                    <ul className="space-y-2 text-sm">
                        <li><a href="#" className="hover:underline">Get help</a></li>
                        <li><a href="#" className="hover:underline">Add your restaurant</a></li>
                        <li><a href="#" className="hover:underline">Sign up to deliver</a></li>
                        <li><a href="#" className="hover:underline">Create a business account</a></li>
                    </ul>
                </div>
            </div>

            {/* Bottom bar */}
            <div className="bg-gray-900 text-white text-sm">
                <div className="max-w-7xl mx-auto px-6 py-4 flex flex-col md:flex-row justify-between items-center text-center md:text-left">
                    <p>Order.uk Copyright 2024, All Rights Reserved.</p>
                    <ul className="flex flex-wrap justify-center space-x-4 mt-2 md:mt-0">
                        <li><a href="#" className="hover:underline">Privacy Policy</a></li>
                        <li><a href="#" className="hover:underline">Terms</a></li>
                        <li><a href="#" className="hover:underline">Pricing</a></li>
                        <li><a href="#" className="hover:underline">Do not sell or share my personal information</a></li>
                    </ul>
                </div>
            </div>
        </footer>
    );
}

export default Footer;
