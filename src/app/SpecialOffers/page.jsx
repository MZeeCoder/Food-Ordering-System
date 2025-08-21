import React from 'react'
import RestaurantHero from '../(components)/SPECIALCOMPONENTS/RestaurantHero'
import HeaderBar from '../(components)/SPECIALCOMPONENTS/HeaderBar'
import OfferBar from '../(components)/SPECIALCOMPONENTS/OfferBar'
import Discount from '../(components)/SPECIALCOMPONENTS/Discount'
import FoodsMenuOffer from '../(components)/SPECIALCOMPONENTS/FoodMenu2/FoodsMenuOffer'
import InfoCard from '../(components)/SPECIALCOMPONENTS/InfoCard'
import MapComponent from '../(components)/SPECIALCOMPONENTS/MapComponent'
import CustomerReviews from '../(components)/SPECIALCOMPONENTS/CustomerReviews'
import PopularRestaurants from '../(components)/PopularRestaurants'
import Footer from '../(components)/Footer'
import AddsComponent from '../(components)/AddsComponent'

const page = () => {
  return (
    <div>
      <AddsComponent/>
      <RestaurantHero />
      <HeaderBar />
      <OfferBar />
      <Discount />
      <FoodsMenuOffer />
      <InfoCard />
      <MapComponent />
      <CustomerReviews />
      <PopularRestaurants />
      <Footer />
    </div>
  )
}

export default page