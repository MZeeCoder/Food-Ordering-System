"use client";
import { useState, useEffect } from "react";
import MealCard from "@/app/(components)/SPECIALCOMPONENTS/MealSection/MealCard";

function Page({ params }) {
    // Automatically open modal on render
    const [open, setOpen] = useState(true);

    // Unwrap params manually
    const unwrappedParams = params;
    const id = unwrappedParams.id;

    console.log(`This is mealdeal page section: ${id}`);

    return (
        <>
            {/* FoodMenu is visible in the background */}
            <div className="backdrop-blur-sm min-h-screen">
                {/* You can render the FoodMenu again or keep the previous page behind */}
                {/* If using Next.js app router, you may need to keep it mounted on the parent */}
            </div>

            {/* MealCard popup */}
            <MealCard id={id} isOpen={open} onClose={() => setOpen(false)} />
        </>
    );
}

export default Page;
