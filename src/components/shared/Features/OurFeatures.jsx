import React from "react";
import "./ourfeatures.scss";
import { FormattedMessage } from "react-intl";
import { IoIosArrowRoundForward } from "react-icons/io";

const OurFeatures = () => {
  return (
    <div className="ourfeatures">
      <div className="top-features">
        <button data-aos="fade-down">
          <FormattedMessage id="what-we-do" />
        </button>
        <h3 data-aos="fade-left">
          <FormattedMessage id="ourfeaturess-title1" />
        </h3>
        <p data-aos="fade-right">
          <FormattedMessage id="ourfeaturess-title2" />
        </p>
      </div>
      <div className="box">
        <div className="boxes">
          <div className="wrapper">
            <div className="item">
            <div className="icon1">
            </div>
            <div className="img1"></div>
            </div>
            <h3>
              <FormattedMessage id="our-title1" />
            </h3>
            <span>
              <FormattedMessage id="our-paragraf1" />
            </span>
            <div className="learn-more">
              <FormattedMessage id="find-out" />
              <IoIosArrowRoundForward />
            </div>
          </div>
        </div>
        <div className="boxes">
          <div className="wrapper">
          <div className="item">
            <div className="icon2">
            </div>
            <div className="img2"></div>
            </div>
            <h3>
              <FormattedMessage id="our-title2" />
            </h3>
            <span>
              <FormattedMessage id="our-paragraf2" />
            </span>
            <div className="learn-more">
              <FormattedMessage id="find-out" />
              <IoIosArrowRoundForward />
            </div>
          </div>
        </div>
        <div className="boxes">
          <div className="wrapper">
          <div className="item">
            <div className="icon3">
            </div>
            <div className="img3"></div>
            </div>
            <h3>
              <FormattedMessage id="our-title3" />
            </h3>
            <span>
              <FormattedMessage id="our-paragraf3" />
            </span>
            <div className="learn-more">
              <FormattedMessage id="find-out" />
              <IoIosArrowRoundForward />
            </div>
          </div>
        </div>
        <div className="boxes">
          <div className="wrapper">
          <div className="item">
            <div className="icon4">
            </div>
            <div className="img4"></div>
            </div>
            <h3>
              <FormattedMessage id="our-title4" />
            </h3>
            <span>
              <FormattedMessage id="our-paragraf4" />
            </span>
            <div className="learn-more">
              <FormattedMessage id="find-out" />
              <IoIosArrowRoundForward />
            </div>
          </div>
        </div>
        <div className="boxes">
          <div className="wrapper">
          <div className="item">
            <div className="icon5">
            </div>
            <div className="img5"></div>
            </div>
            <h3>
              <FormattedMessage id="our-title5" />
            </h3>
            <span>
              <FormattedMessage id="our-paragraf5" />
            </span>
            
            <div className="learn-more">
              <FormattedMessage id="find-out" />
              <IoIosArrowRoundForward />
            </div>
          </div>
        </div>
        <div className="boxes">
          <div className="wrapper">
          <div className="item">
            <div className="icon6">
            </div>
            <div className="img6"></div>
            </div>
            <h3>
              <FormattedMessage id="our-title6" />
            </h3>
            <span>
              <FormattedMessage id="our-paragraf6" />
            </span>
            <div className="learn-more">
              <FormattedMessage id="find-out" />
              <IoIosArrowRoundForward />
            </div>
          </div>
        </div>
      </div>
      <button className="view">
        <FormattedMessage id="view" defaultMessage="View all Features" />
      </button>
    </div>
  );
};

export default OurFeatures;
