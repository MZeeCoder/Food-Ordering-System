import React from 'react'

function Time() {
    return (
        <div className="bg-orange-500 text-white rounded-lg px-4 py-2 flex items-center gap-3 w-fit">
            {/* Clock Icon */}
            <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-6 w-6"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
            >
                <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M12 6v6l4 2m6-2a10 10 0 11-20 0 10 10 0 0120 0z"
                />
            </svg>

            {/* Text */}
            <span className="font-medium">Open until 3:00 AM</span>
        </div>

    )
}

export default Time