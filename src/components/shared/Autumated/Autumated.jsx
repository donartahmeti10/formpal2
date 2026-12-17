import React from "react";
import "./autumated.scss";
import { FormattedMessage } from "react-intl";

const Autumated = () => {
  return (
    <div className="autumated">
      <div data-aos="fade-left" className="left-side">
        <div data-aos="fade-right" className="image1-left-side"></div>
        <div className="image2-left-side"></div>
      </div>
      <div className="right-side">
        <h3>
          <FormattedMessage
            id="autumated-text1"
          />
        </h3>
        <p>
          <FormattedMessage
            id="autumated-text2"
          />
        </p>
        <div className="items-right">
          <div className="wrap-text-icon">
            <div className="icon1-right"></div>
            <span>
              <FormattedMessage
                id="autumated-text3"
              />
            </span>
          </div>
          <div className="wrap-text-icon">
            <div className="icon2-right"></div>
            <span>
              <FormattedMessage
                id="autumated-text4"
              />
            </span>
          </div>
          <div className="wrap-text-icon">
            <div className="icon3-right"></div>
            <span>
              <FormattedMessage
                id="autumated-text5"
              />
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Autumated;
