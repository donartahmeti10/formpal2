import React from "react";
import "./front.scss";
import { FormattedMessage } from "react-intl";
import { FaApple } from "react-icons/fa";
import { IoLogoAndroid } from "react-icons/io";
import { TiVendorMicrosoft } from "react-icons/ti";

const Front = () => {
  return (
    <div className="container">
      <div className="top-container">
        <div className="left">
          <h1 data-aos='zoom-in-up'>
            <FormattedMessage
              id="front-text1"
            />
            <span>
              <FormattedMessage id="front-text11"/>
            </span>
          </h1>
          <p>
            <FormattedMessage
              id="front-text2"
            />
          </p>
          <div className="button-flex">
            <button className="btn">
              <FormattedMessage
                id="front-text3"
              />
            </button>
            <div className="btn-banner">
              <FormattedMessage id="front-text4"/>
            </div>
          </div>
          <div className="compatible" data-aos="fade-up">
            <span>
              <FormattedMessage
                id="front-text5"
              />
            </span>
            <div className="front-icons"  >
              <div className="front-icon1">
                <FaApple />
              </div>
              <div className="front-icon2">
                <IoLogoAndroid />
              </div>
              <div className="front-icon3">
                <TiVendorMicrosoft />
              </div>
            </div>
          </div>
        </div>
        <div className="right">
         <div className="image1"></div>
          <div className="image2"></div>
          <div className="image3" data-aos="fade-left"></div>
        </div>
      </div>
    </div>
  );
};

export default Front;
