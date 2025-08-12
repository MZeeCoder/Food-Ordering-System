import React from "react";
import Image from "next/image";
import IntroPage from "./components/IntroPage";
import FoodCategory from "./components/FoodCategory";
import PopularCategory from "./components/PopularCategory";
import PopularRestaurants from "./components/PopularRestaurants";
import PromoBanner from "./components/PromoBanner";
import PartnerComponent from "./components/PartnerComponent";
import FAQSection from "./components/FAQSection";
import StatsBar from "./components/StatsBar";
import Footer from "./components/Footer";
import BottemBar from "./components/BottemBar";


export default function Page() {
  return (
    <div>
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
