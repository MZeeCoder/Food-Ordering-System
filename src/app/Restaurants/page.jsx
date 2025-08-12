import React from 'react'
import FoodMenu from '../components/FoodMenu'
import InfoCard from '../components/InfoCard'
import MapComponent from '../components/MapComponent'
import CustomerReviews from '../components/CustomerReviews'
import PopularRestaurants from '../components/PopularRestaurants'
import Footer from '../components/Footer'

function page() {
  return (
    <div >
      <h1 className="pl-45 text-3xl font-extrabold text-orange-500 mb-6">
        Burgers
      </h1>
      <FoodMenu />
      <h1 className="pl-45 text-3xl font-extrabold text-orange-500 mb-6">
        Fries
      </h1>
      <FoodMenu />
      <h1 className="pl-45 text-3xl font-extrabold text-orange-500 mb-6">
        Cold Drinks
      </h1>
      <FoodMenu />
      <InfoCard />
      <MapComponent />
      <CustomerReviews />
      <PopularRestaurants />
      <Footer />
    </div>
  )
}

export default page