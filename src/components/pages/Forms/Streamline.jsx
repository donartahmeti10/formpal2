import React from "react";
import "./streamline.scss";
import { FormattedMessage } from "react-intl";

const Streamline = () => {
  return (
    <div className="streamline">
      <div className="left-streamline">
        <h1 data-aos="fade-left">
          <FormattedMessage
            id="text-streamline1"
          />
        </h1>
        <p data-aos="fade-right">
          <FormattedMessage
            id="text-streamline2"
          />
        </p>
        <div className="button-streamline">
          <button data-aos="fade-right" className="btn">
            <FormattedMessage
              id="text-streamline3"
            />
          </button>
          <button data-aos="fade-left" className="btn-banner">
            <FormattedMessage
              id="text-streamline4"
            />
          </button>
        </div>
      </div>
      <div className="right-streamline">
        <div data-aos="zoom-out" className="image-streamline"></div>
      </div>
    </div>
  );
};

export default Streamline;
