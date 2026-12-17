import React from 'react'
import Navbar from '../../components/shared/Navbar/Navbar'
import Footer from '../../components/shared/Footer/Footer'
import Start from '../../components/shared/Start/Start'
import Above from '../../components/shared/Above/Above'
import DataMenagment from '../../components/pages/Data-menagment/Data-Menagment'
import Entry from '../../components/pages/Data-menagment/Entry'
import Import from '../../components/pages/Data-menagment/Import'

const Datamanagement = () => {
  return (
    <div>
        <Navbar/>
        <DataMenagment />
        <Import />
        <Entry />
        <Start />
        <Above />
        <Footer />
    </div>
  )
}

export default Datamanagement