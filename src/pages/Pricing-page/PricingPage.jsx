import React from 'react'
import Navbar from '../../components/shared/Navbar/Navbar'
import Footer from '../../components/shared/Footer/Footer'
import Priciing from '../../components/pages/Pricing/Priciing'
import Start from '../../components/shared/Start/Start'
import Above from '../../components/shared/Above/Above'

const PricingPage = () => {
  return (
    <div>
        <Navbar />
        <Priciing />
        <Start />
        <Above />
        <Footer />
    </div>
  )
}

export default PricingPage