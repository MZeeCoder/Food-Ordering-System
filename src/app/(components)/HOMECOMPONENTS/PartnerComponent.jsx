import React from "react";
import PartnerCard from "./PartnerCard";

const partnersData = [
    {
        image: "/images/chef.png",
        badge: "Earn more with lower fees",
        subTitle: "Signup as a business",
        title: "Partner with us",
    },
    {
        image: "/images/chef2.png",
        badge: "Avail exclusiv perks",
        subTitle: "Signup as a rider",
        title: "Ride with us",
    },
    // more partners here...
];

function PartnerComponent() {
    return (
        <div className="lg:h-[355px] lg:w-7xl lg:mx-auto md:w-2xl mx-auto mt-10 mb-10 flex justify-around gap-5">
            {partnersData.map((partner, index) => (
                <PartnerCard
                    key={index}
                    image={partner.image}
                    badge={partner.badge}
                    subTitle={partner.subTitle}
                    title={partner.title}
                />
            ))}
        </div>
    );
}

export default PartnerComponent;
