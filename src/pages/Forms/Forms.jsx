import React from 'react'
import Navbar from '../../components/shared/Navbar/Navbar'
import Footer from '../../components/shared/Footer/Footer'
import Forms1 from '../../components/pages/Forms/Forms'
import Creating from '../../components/pages/Forms/Creating'
import Streamline from '../../components/pages/Forms/Streamline'

const Forms = () => {
  return (
    <div>
        <Navbar />
        <Forms1 />
        <Creating />
        <Streamline />
        <Footer/>
    </div>
  )
}

export default Forms