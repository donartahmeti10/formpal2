import React from "react";
import "./data-menagment.scss";
import { FormattedMessage } from "react-intl";
import { FaPlay } from "react-icons/fa6";

const DataMenagment = () => {
  return (
    <div className="datamenagment-container">
      <div className="left-datamenagment">
        <h1 data-aos="fade-left">
          <FormattedMessage
            id="datamenagment-text1"
          />
        </h1>
        <p data-aos="fade-right">
          <FormattedMessage
            id="datamenagment-text2"
          />
        </p>
        <div data-aos="fade-left" className="button-datamenagment">
          <button className="btn-forms">
            <FaPlay />
          </button>
          <span>
            <FormattedMessage
              id="datamenagment-text4"
            />
          </span>
        </div>
      </div>
      <div className="right-datamenagment">
        <div className="image1"></div>
        <div className="image2"></div>
        <div data-aos="flip-left" className="image3"></div>
      </div>
    </div>
  );
};

export default DataMenagment;
