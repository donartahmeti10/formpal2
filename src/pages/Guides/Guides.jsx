import React from 'react'
import Navbar from '../../components/shared/Navbar/Navbar'
import Footer from '../../components/shared/Footer/Footer'
import UserGuides from '../../components/pages/Guides/UserGuides'
import Learn from '../../components/pages/Guides/Learn'
import Creating from '../../components/pages/Forms/Creating'
import Questions from '../../components/pages/Faqs/Questions'

const Guides = () => {
  return (
    <div>
        <Navbar />
        <UserGuides />
        <Learn />
        <Creating />
        <Questions />
        <Footer />
    </div>
  )
}

export default Guides