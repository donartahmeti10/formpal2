import React, {useState} from "react";
import "./mobilenav.scss";
import { Link } from "react-router-dom";
import { CgClose } from "react-icons/cg";
import {IoIosArrowRoundForward} from 'react-icons/io'
import { AiOutlineArrowDown } from "react-icons/ai";
import { FormattedMessage } from "react-intl";
import { Data, Data1 } from "./data";

const Mobilenav = (props) => {
  const [dropdown, setDropdown] = useState(false);
  const [dropdown1, setDropdown1] = useState(false);

  return (
    <div className="mobile-nav">
      <div className="sidebar">
        <div className="logo-container">
        <div className="mobilenav">
        <Link to="/" className="sidebar-logo"></Link>
        <h1>Formpal</h1>
      </div>
        <button onClick={props.closeSidebar}>
          <CgClose />
        </button>
        </div>

        <div className="sidebar-link">
          <div className="inner-sidebar-link">
            <Link to='/' className="link"><FormattedMessage id="products" /></Link>
            <button>
              <AiOutlineArrowDown />
            </button>
          </div>
        </div>

        <div className="sidebar-link">
          <div className="inner-sidebar-link">
            <Link to='/features' className="link">
              <FormattedMessage id="features" />
            </Link>
            <button onClick={() => setDropdown(!dropdown)}>
              <AiOutlineArrowDown />
            </button>
          </div>
          {dropdown ? (
            <div className="dropdown-links">
               <h5>
          <FormattedMessage
            id="formpal-features"
          />
        </h5>
        {Data.map((props) => {
          return(
            <Link to={props.to}>
            <div className="sidebar-title">
              <h2>{props.title}</h2>
              <p>{props.paragraf}</p>
            </div>
            </Link>
          )
        })}
          <button className="btn-one">
          <FormattedMessage id="view-all" /><IoIosArrowRoundForward />
        </button>
        <div className="right">
        <h5>
          <FormattedMessage
            id="other-services"
          />
        </h5>
        <div className="right-side-item">
          <h4>
            <FormattedMessage
              id="boost-productivity"
            />
          </h4>
          <p>
            <FormattedMessage
              id="automated-tasks"
            />
          </p>
          <h4>
            <FormattedMessage id="how-to"/>
          </h4>
          <p>
            <FormattedMessage id="faq"/>
          </p>
          <p>
            <FormattedMessage id="support-megamenu" />
          </p>

          <button className="btn"><FormattedMessage id="contact-now" /></button>
        </div>
      </div>
            </div>
          ): null }
        </div>

        <div className="sidebar-link">
          <div className="inner-sidebar-link">
            <Link to='/pricing' className="link"><FormattedMessage id="pricing" /></Link>
          </div>
        </div>

        <div className="sidebar-link">
          <div className="inner-sidebar-link">
            <Link to='/' className="link"><FormattedMessage id="about" /></Link>
            <button onClick={() => setDropdown1(!dropdown1)}>
              <AiOutlineArrowDown />
            </button>
          </div>
          {dropdown1 ? (
            <div className="dropdown-links">
               <h5>
          <FormattedMessage
            id="formpal-features"
          />
        </h5>
        {Data1.map((props) => {
          return(
            <Link to={props.to}>
            <div className="sidebar-title">
              <h2>{props.title}</h2>
              <p>{props.paragraf}</p>
            </div>
            </Link>
          )
        })}
          <button className="btn-one">
          <FormattedMessage id="view-all" /> <IoIosArrowRoundForward />
        </button>
        <div className="right1">
        <h5>
          <FormattedMessage
            id="user-guides"
          />
        </h5>
        <div className="bg-sidebar"></div>
        <div className="shadow-mg-sidebar"></div>
        <div className="all-text">
        <div className="icon-mg"></div>
        <h4><FormattedMessage id="formpal-best-practices"/></h4>
        <span><FormattedMessage id="text-megamenu1"/></span>
        <button className="btn-mg"><FormattedMessage id="learn-more" /></button>
        </div>
      </div>
            </div>
          ): null }
        </div>

        <div className="sidebar-link">
          <div className="inner-sidebar-link">
            <Link to='/guides' className="link"><FormattedMessage id="blog" /></Link>
          </div>
        </div>
        <div className="sidebar-auth">
        <Link to="/login" className="first-button">
          Log In
        </Link>
        <Link to="/signup" className="btn">
          Sign Up
        </Link>
        </div>
      </div>
      <div className="backdrop" onClick={props.closeSidebar}></div>
    </div>
  );
};

export default Mobilenav;
