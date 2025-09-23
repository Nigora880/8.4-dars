import { Collection, Hero, OurBrands, Season } from '@/modules'
import NewArrivals from '@/modules/arrivals/NewArrivals'
import React from 'react'

const Home = () => {
  return (
    <main>
      <Hero/>
      <Season/>
      <Collection/>
      <NewArrivals/>
      <OurBrands/>
    </main>
  )
}

export default Home