import React from "react";
import Image from "next/image";
import IntroPage from "./(components)/HOMECOMPONENTS/IntroPage";
import FoodCategory from "./(components)/HOMECOMPONENTS/FoodCategory";
import PopularCategory from "./(components)/HOMECOMPONENTS/PopularCategory";
import PopularRestaurants from "./(components)/PopularRestaurants";
import PromoBanner from "./(components)/HOMECOMPONENTS/PromoBanner";
import PartnerComponent from "./(components)/HOMECOMPONENTS/PartnerComponent";
import FAQSection from "./(components)/HOMECOMPONENTS/FAQSection";
import StatsBar from "./(components)/HOMECOMPONENTS/StatsBar";
import Footer from "./(components)/Footer";



export default function Page() {
  return (
    <div>
      {/* <h1 className="text-6xl">breadcrumb navigation</h1>
      <h1 className="text-6xl">dinmoic routering</h1> */}
      <IntroPage />
      <FoodCategory />
      <PopularCategory />
      <PopularRestaurants />
      <PromoBanner />
      <PartnerComponent />
      <FAQSection />
      <StatsBar />
      <Footer />
    </div>
  );
}
