import React from "react";
import "./secure.scss";
import { FormattedMessage } from "react-intl";

const Secure = () => {
  return (
    <div className="secure">
        <button data-aos="fade-right">
          <FormattedMessage id="secure-text1"/>
        </button>
        <h2 data-aos="fade-left">
          <FormattedMessage
            id="secure-text2"
          />
        </h2>
        <p data-aos="fade-right">
          <FormattedMessage
            id="secure-text3"
          />
        </p>
        <div className="secure-image"  data-aos="fade-left"></div>
      </div>
  );
};

export default Secure;
