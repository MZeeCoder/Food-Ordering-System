'use client'
import React, { useState } from 'react'
import Image from 'next/image'

const ads = [
  { image: '/images/add1.png' },
  { image: '/images/add2.png' },
  { image: '/images/add3.png' },
]

function AddsComponent() {
  const [openAds, setOpenAds] = useState(Array(ads.length).fill(true))

  const handleClose = (index) => {
    const updated = [...openAds]
    updated[index] = false
    setOpenAds(updated)
  }

  if (openAds.every(open => !open)) return null

  return (
    <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm overflow-auto px-4 py-8">
      <div className="flex flex-col h-400 items-center gap-10 max-w-full mx-auto">
        {ads.map((ad, index) => (
          openAds[index] && (
            <div
              key={index}
              className="
             bg-white rounded-xl shadow-lg
                w-full max-w-md    /* Mobile max width */           
                md:max-w-3xl       /* Tablet max width */
                lg:max-w-4xl       /* Laptop/Desktop max width */
                flex flex-col md:flex-row relative overflow-hidden
              "
            >
              <div className="hidden md:block md:w-1/2">
                <Image
                  src={ad.image}
                  alt={`Ad ${index + 1}`}
                  width={300}
                  height={200}
                  className="object-cover rounded-l-xl"
                  priority
                />
              </div>
              <div className="w-full md:w-1/2 p-6 md:p-8 relative flex flex-col">
                <button
                  onClick={() => handleClose(index)}
                  className="absolute top-4 right-4 text-white bg-[#0A0A23] rounded-full w-8 h-8 flex items-center justify-center hover:bg-[#1a1a45] transition"
                  aria-label={`Close ad ${index + 1}`}
                >
                  <svg
                    className="w-4 h-4"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M6 18L18 6M6 6l12 12"
                    />
                  </svg>
                </button>

                <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">
                  Please Enter Your <br />
                  <span className="text-[#0A0A23] underline underline-offset-4">
                    Post Code
                  </span>
                </h2>

                <p className="text-sm text-gray-600 mb-6">
                  To start placing delivery order, please enter your full postcode here
                </p>

                <div className="flex rounded-full overflow-hidden shadow-md mb-6">
                  <input
                    type="text"
                    placeholder="eg. AA1 1BB"
                    className="w-full px-4 py-3 focus:outline-none text-gray-700 placeholder-gray-400"
                  />
                  <button className="bg-orange-500 text-white px-6 font-semibold hover:bg-orange-600 transition">
                    Find
                  </button>
                </div>

                <div className="flex items-center justify-center text-sm text-gray-500 mb-4">
                  <span className="border-t border-gray-300 w-full"></span>
                  <span className="mx-2">or</span>
                  <span className="border-t border-gray-300 w-full"></span>
                </div>

                <div className="flex flex-col space-y-4">
                  <button className="bg-white border border-gray-300 text-gray-700 px-6 py-3 rounded-full hover:bg-gray-100 transition">
                    Use Current Location
                  </button>
                  <button className="bg-white border border-gray-300 text-gray-700 px-6 py-3 rounded-full hover:bg-gray-100 transition">
                    Enter Address Manually
                  </button>
                </div>
              </div>
            </div>
          )
        ))}
      </div>
    </div>
  )
}

export default AddsComponent
