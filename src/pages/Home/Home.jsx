import React from 'react'
import Navbar from '../../components/shared/Navbar/Navbar'
import Front from '../../components/shared/Front-banner/Front'
import Secure from '../../components/shared/Secure/Secure'
import Productivity from '../../components/shared/Productivity/Productivity'
import Autumated from '../../components/shared/Autumated/Autumated'
import OurFeatures from '../../components/shared/Features/OurFeatures'
import Pricing from '../../components/shared/Pricing/Pricing'
import Start from '../../components/shared/Start/Start'
import Above from '../../components/shared/Above/Above'
import Footer from '../../components/shared/Footer/Footer'

const Home = () => {
  return (
    <div>
      <Navbar />
      <Front />
      <Secure />
      <Productivity />
      <Autumated />
      <OurFeatures />
      <Pricing />
      <Start />
      <Above />
      <Footer />
    </div>
  )
}

export default Home