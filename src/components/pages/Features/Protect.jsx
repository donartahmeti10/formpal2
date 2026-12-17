import React from "react";
import "./protect.scss";
import { FormattedMessage } from "react-intl";
import { IoIosArrowRoundForward } from "react-icons/io";

const Protectt = () => {
  return (
    <div className="protect">
      <div data-aos="fade-right" className="right-protect">
        <div className="right-img1">
          <div className="icon1-protect"></div>
          <div className="img1-protect"></div>
        </div>
        <h1>
          <FormattedMessage id="protect-text1"/>
        </h1>
        <small>
          <FormattedMessage
            id="protect-text2"
          />
        </small>
        <br/>
        <br />
        <span><FormattedMessage id="protect-text3"/></span>
        <div className="flex-2">
          <p>
            <FormattedMessage
              id="collection-text3"
            />
          </p>
          <IoIosArrowRoundForward />
        </div>
      </div>
      <div className="left-protect">
        <div className="image1-protect"></div>
        <div data-aos="flip-left" className="image2-protect"></div>
      </div>
    </div>
  );
};

export default Protectt;
