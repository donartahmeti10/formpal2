import React from "react";
import "./guides.scss";
import { FormattedMessage } from "react-intl";
import { FaPlay } from "react-icons/fa6";

const UserGuides = () => {
  return (
    <div className="guides-container">
      <div className="left-guides">
        <h1 data-aos="fade-left">
          <FormattedMessage
            id="guides-text1"
          />
        </h1>
        <p data-aos="fade-right">
          <FormattedMessage
            id="guides-text2"
          />
        </p>
        <div data-aos="fade-left" className="button-guides">
          <button className="btn-forms">
            <FaPlay />
          </button>
          <span>
            <FormattedMessage id="guides-text4" />
          </span>
        </div>
      </div>
      <div className="right-guides">
        <div className="image1"></div>
        <div className="image2"></div>
        <div data-aos="flip-left" className="image3"></div>
      </div>
    </div>
  );
};

export default UserGuides;
