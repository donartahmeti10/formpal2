import React from "react";
import "./collection.scss";
import { FormattedMessage } from "react-intl";
import { IoIosArrowRoundForward } from "react-icons/io";

const Collection = () => {
  return (
    <div className="collection">
      <div className="left-collection">
        <div className="image1-collection"></div>
        <div className="img-container">
        <div data-aos="flip-left" className="image2-collection"></div>
        </div>
      </div>
      <di data-aos="fade-left"  className="right-collection">
        <div className="right-img">
          <div className="icon-collection"></div>
          <div className="img-collection"></div>
        </div>
        <h1>
          <FormattedMessage id="collection-text1"/>
        </h1>
        <small>
          <FormattedMessage
            id="collection-text2"
          />
        </small>
        <div className="flex-1">
          <p>
            <FormattedMessage
              id="collection-text3"
            />
          </p>
          <div className="icon-collection">
          <IoIosArrowRoundForward />
          </div>
        </div>
      </di>
    </div>
  );
};

export default Collection;
