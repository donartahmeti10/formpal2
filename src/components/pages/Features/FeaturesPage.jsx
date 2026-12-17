import React from "react";
import "./featurespage.scss";
import { FormattedMessage } from "react-intl";
import { FaPlay } from "react-icons/fa6";

const FeaturesPage = () => {
  return (
    <div className="features-container">
      <div className="left-features">
        <h1 data-aos="fade-down">
          <FormattedMessage
            id="featurespage-text1"
          />
        </h1>
        <p>
          <FormattedMessage
            id="featurespage-text2"
          />
        </p>
        <div className="button-features">
          <button className="btn">
            <FormattedMessage
              id="featurespage-text3"
            />
          </button>
          <button className="btn-forms">
            <FaPlay />
          </button>
          <span>
            <FormattedMessage
              id="featurespage-text4"
            />
          </span>
        </div>
      </div>
      <div className="right-features">
        <div className="image1"></div>
        <div className="image2"></div>
        <div data-aos="flip-right" className="image3"></div>
      </div>
    </div>
  );
};

export default FeaturesPage;
