import React from 'react'
import Banner from './Banner'
import Categories from './Categories'
import TreandingProduct from './TreandingProduct'
import DealsSection from './DealSection'
import FeaturesSection from './FeaturesSection'
import BlogSection from '../../components/BlogSection'
import Footer from '../../components/Footer'


const HomePage = () => {
  return (
    <div>
      <Banner />
      <Categories />
     <TreandingProduct />
     <DealsSection />
     <BlogSection />
     <FeaturesSection />
     
     <Footer />
    </div>
  )
}

export default HomePage
