import React from 'react'
import Navbar from '../../components/shared/Navbar/Navbar'
import Footer from '../../components/shared/Footer/Footer'
import Login from '../../components/pages/Login/Login'

const LoginPage = () => {
  return (
    <div>
        <Navbar />
        <Login />
        <Footer />
    </div>
  )
}

export default LoginPage