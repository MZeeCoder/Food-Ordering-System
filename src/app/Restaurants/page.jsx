import React from 'react'
import Griding from '../(components)/RESTRAURANTCOMPONENT/Griding'
import InfoCard from '../(components)/SPECIALCOMPONENTS/InfoCard'
import MapComponent from '../(components)/SPECIALCOMPONENTS/MapComponent'
import CustomerReviews from '../(components)/SPECIALCOMPONENTS/CustomerReviews'
import PopularRestaurants from '../(components)/PopularRestaurants'
import Footer from '../(components)/Footer'

function page() {
  return (
    <div >
      <Griding />
      <InfoCard />
      <MapComponent />
      <CustomerReviews />
      <PopularRestaurants />
      <Footer />
    </div>
  )
}

export default page