"use client";
import React, { useState } from "react";
import { GoogleMap, LoadScript, Marker, InfoWindow } from "@react-google-maps/api";

const locations = [
    {
        id: 1,
        name: "McDonald's",
        branch: "South London",
        address: "Tooley St, London Bridge, London SE1 2TF, United Kingdom",
        phone: "+934443-43",
        website: "http://mcdonalds.uk/",
        position: { lat: 51.505, lng: -0.085 }
    }
    // Add more locations here
];

const containerStyle = {
    width: "100%",
    height: "450px"
};

export default function MapComponent() {
    const [selected, setSelected] = useState(null);

    return (
        <div className="max-w-6xl mx-auto m-5 rounded-4xl shadow-2xl border border-gray-200 overflow-hidden">
            <LoadScript googleMapsApiKey="AIzaSyA71qd0H2VOlo3EKqjz-Z1XEXL0LiUuNpU">
                <GoogleMap
                    mapContainerStyle={containerStyle}
                    center={{ lat: 51.505, lng: -0.085 }}
                    zoom={14}
                >
                    {locations.map((loc) => (
                        <Marker
                            key={loc.id}
                            position={loc.position}
                            onClick={() => setSelected(loc)}
                        />
                    ))}

                    {selected && (
                        <InfoWindow
                            position={selected.position}
                            onCloseClick={() => setSelected(null)}
                        >
                            <div className="bg-[#0a0a23] text-white p-4 rounded-xl w-64">
                                <h2 className="text-lg font-bold">
                                    {selected.name}
                                </h2>
                                <p className="text-[#00ff90]">{selected.branch}</p>
                                <p className="text-sm mt-2">{selected.address}</p>
                                <p className="mt-2 font-semibold">Phone number</p>
                                <p>{selected.phone}</p>
                                <p className="mt-2 font-semibold">Website</p>
                                <a
                                    href={selected.website}
                                    className="text-[#00ff90] underline"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                >
                                    {selected.website}
                                </a>
                            </div>
                        </InfoWindow>
                    )}
                </GoogleMap>
            </LoadScript>
        </div>
    );
}
