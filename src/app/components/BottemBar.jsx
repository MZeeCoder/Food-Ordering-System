import React from 'react'

function BottemBar() {
    return (
        <div className="bg-gray-900 text-white text-sm">
            <div className="max-w-7xl mx-auto px-4 py-4 flex flex-col md:flex-row justify-between items-center">
                <p>Order.uk Copyright 2024, All Rights Reserved.</p>
                <ul className="flex space-x-4 mt-2 md:mt-0">
                    <li><a href="#" className="hover:underline">Privacy Policy</a></li>
                    <li><a href="#" className="hover:underline">Terms</a></li>
                    <li><a href="#" className="hover:underline">Pricing</a></li>
                    <li><a href="#" className="hover:underline">Do not sell or share my personal information</a></li>
                </ul>
            </div>
        </div>
    )
}

export default BottemBar