import React from "react";
import "./above.scss";
import { FormattedMessage } from "react-intl";

const Above = () => {
  return (
    <div className="above">
      <div className="leftside-above">
        <h2 data-aos="fade-right">
          <FormattedMessage
            id="above-text1"
          />
        </h2>
        <p data-aos="fade-left">
          <FormattedMessage
            id="above-text2"
          />
        </p>
        <button data-aos="fade-right" className="btn">
          <FormattedMessage id="get-started-now"/>
        </button>
      </div>
      <div
        data-aos="flip-right"
        data-aos-duration="1000"
        className="rightside-above"
      >
        <div className="image-above"></div>
      </div>
    </div>
  );
};

export default Above;
