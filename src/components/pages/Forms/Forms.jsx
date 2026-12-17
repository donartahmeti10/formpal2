import React from "react";
import "./forms.scss";
import { FormattedMessage } from "react-intl";
import { FaPlay } from "react-icons/fa6";

const Forms1 = () => {
  return (
    <div className="container-forms">
      <div className="top-container">
        <div className="left-forms">
          <h2 data-aos="fade-right">
            <FormattedMessage
              id="forms-text1"
            />
          </h2>
          <p data-aos="fade-left">
            <FormattedMessage
              id="forms-text2"
            />
          </p>
          <div data-aos="fade-right" className="buttons-forms">
            <button className="btn-forms">
              <FaPlay />
            </button>
            <div className="button-forms">
              <FormattedMessage
                id="forms-text3"
              />
            </div>
          </div>
        </div>
        <div className="right">
          <div className="image1"></div>
          <div className="image2"></div>
          <div data-aos="flip-up" className="image-forms3"></div>
        </div>
      </div>
    </div>
  );
};

export default Forms1;
