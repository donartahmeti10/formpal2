import React from 'react'
import Navbar from '../../components/shared/Navbar/Navbar'
import Footer from '../../components/shared/Footer/Footer'
import FeaturesPage from '../../components/pages/Features/FeaturesPage'
import Collection from '../../components/pages/Features/Collection'
import Protectt from '../../components/pages/Features/Protect'
import Organize from '../../components/pages/Features/Organize'
import External from '../../components/pages/Features/External'
import Integrations from '../../components/pages/Features/Integrations'
import Start from '../../components/shared/Start/Start'
import Above from '../../components/shared/Above/Above'

const Features = () => {
  return (
    <div>
        <Navbar />
        <FeaturesPage />
        <Collection />
        <Protectt />
        <Organize />
        <External />
        <Integrations />
        <Start />
        <Above />
        <Footer />
    </div>
  )
}

export default Features