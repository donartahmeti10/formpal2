import React from "react";
import FAQitem from "./FAQitem.jsx";
import { FAQdata } from "./data.js";
import { FormattedMessage } from "react-intl";
import Carousel from "react-elastic-carousel";
import { FaCircleQuestion } from "react-icons/fa6";

const Questions = () => {
  return (
    <div className="question-container">
      <div className="qc-content" data-aos="fade-right">
        <h1>
          <FormattedMessage
            id="faq-title"
          />
        </h1>
        <p className="tx">
          <FormattedMessage
            id="qc-tx"
          />
        </p>
        <div className="img-faqs"></div>
        <h2>
          <FormattedMessage id="faqs-title1" />
        </h2>
        <span>
          <FormattedMessage
            id="faqs-title2"
          />
        </span>
        <button className="btn">
          <FormattedMessage id="faqs-title3"/>
        </button>
      </div>
      {/* <Carousel> */}
      <div className="all-faqs">
        <h2>
          <FormattedMessage id="faqs-title4" />
        </h2>
        <div className="other-faqs" data-aos="zoom-in">
          {FAQdata.map((props, index) => (
            <FAQitem key={index} title={props.title} answer={props.answer} />
          ))}
        </div>
        <button className="btn-faqs">
          <FaCircleQuestion />{" "}
          <FormattedMessage id="faqs-title5"/>
        </button>
      </div>
      {/* </Carousel> */}
    </div>
  );
};

export default Questions;
