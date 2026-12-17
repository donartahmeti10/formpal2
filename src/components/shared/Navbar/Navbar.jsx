import React,{useState} from "react";
import "./navbar.scss";
import { Link } from "react-router-dom";
import { FormattedMessage } from "react-intl";
import { MdKeyboardArrowDown } from "react-icons/md";
import {BsTriangleFill} from 'react-icons/bs'
import {AiOutlineMenu} from 'react-icons/ai'
import Features from "./Megamenus/Features";
import About from "./Megamenus/About";
import MobileNav from "./Mobilenav";

const Navbar = () => {

  const [showSidebar, setShowSidebar] = useState(false);


  return (
    <nav>
      <div className="top-navbar">
        <Link to="/" className="nav-logo"></Link>
        <Link to='/' className="textt" ><h1>Formpal</h1></Link>
      </div>

      <div className="nav-links">

        <div className="nav-link products-link">
          <Link to="/" className="inner-nav-link">
            <FormattedMessage id="products"/>
           <MdKeyboardArrowDown className="arrow1" />
          </Link>
          <div className="line"></div>
        </div>
        <div className="nav-link features-link">
          <Link to="/features" className="inner-nav-link">
            <FormattedMessage id="features" />
            <MdKeyboardArrowDown className="arrow1" /> 
          </Link>
          <Features />
          <div className='megamenu-arrow'><BsTriangleFill /></div>
          <div className="line"></div>
        </div>
        <div className="nav-link pricing-link">
          <Link to="/pricing" className="inner-nav-link">
            <FormattedMessage id="pricing"/>
          </Link>
          <div className="line"></div>
        </div>
        <div className="nav-link about-link">
          <Link to="/" className="inner-nav-link">
            <FormattedMessage id="about" />
            <MdKeyboardArrowDown className="arrow1" /> 
          </Link>
          <About />
          <div className="line"></div>
        </div>
        <div className="nav-link blog-link">
          <Link to="/guides" className="inner-nav-link">
            <FormattedMessage id="blog" />
          </Link>
          <div className="line"></div>
        </div>
      </div>

      <div className="nav-right">
        <Link to="/login" className="first-button">
          Log In
        </Link>
        <Link to="/signup" className="btn">
          Sign Up
        </Link>
      </div>
      {showSidebar ? <MobileNav closeSidebar={() => setShowSidebar(false) } /> : null } 
      <button className="menu-button" onClick={() => setShowSidebar(true)} >
        <AiOutlineMenu />
      </button>
    </nav>
  );
};

export default Navbar;
