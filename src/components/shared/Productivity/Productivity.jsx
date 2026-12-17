import React from "react";
import "./productivity.scss";
import { FormattedMessage } from "react-intl";

const Productivity = () => {
  return (
    <div className="productivity">
      <div className="text">
        <h3 data-aos="zoom-in-up">
          <FormattedMessage
            id="productivity-text1"
          />
        </h3>
        <p>
          <FormattedMessage
            id="productivity-text2"
          />
        </p>
      </div>
      <div data-aos="zoom-in" className="line-boxes">
        <div className="wrap-icon">
        <div className="icon-boxes1"></div>
          <span>
            <FormattedMessage
              id="productivity-text3"
            />
          </span>
        </div>
        <div className="wrap-icon">
          <div className="icon-boxes2"></div>
          <span>
            <FormattedMessage
              id="productivity-text4"
              defaultMessage="Consume the API s in your front "
            />
          </span>
        </div>
        <div className="wrap-icon1">
          <div className="icon-boxes3"></div>
          <span>
            <FormattedMessage
              id="productivity-text5"
              defaultMessage="Manage the data coming in "
            />
          </span>
        </div>
      </div>
    </div>
  );
};

export default Productivity;
