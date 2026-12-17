import React from "react";
import "./organize.scss";
import { FormattedMessage } from "react-intl";
import { IoIosArrowRoundForward } from "react-icons/io";

const Organize = () => {
  return (
    <div className="organize">
      <div  className="left-organize">
        <div className="image1-organize"></div>
        <div data-aos="flip-left" className="image2-organize"></div>
      </div>
      <div data-aos="fade-left" className="right-organize">
        <div className="right-img-organize">
          <div className="icon-organize"></div>
          <div className="img-organize"></div>
        </div>
        <h1>
          <FormattedMessage id="organize-text1" />
        </h1>
        <div className="text-gap">
        <small>
          <FormattedMessage
            id="organize-text2"
          />
        </small>
        <span>
          <FormattedMessage
            id="organize-text3"
          />
        </span>
        </div>
        <div className="flex-organize">
          <p>
            <FormattedMessage id="collection-text3"/>
          </p>
          <IoIosArrowRoundForward />
        </div>
      </div>
    </div>
  );
};

export default Organize;
