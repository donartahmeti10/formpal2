import React from "react";
import "./start.scss";
import { FormattedMessage } from "react-intl";

const Start = () => {
  return (
    <div className="start">
      <div data-aos="fade-right" className="top-start">
        <h1>
          <FormattedMessage id="start-text1"/>
          <small>
            <FormattedMessage id="now" />
          </small>
        </h1>
      </div>
      <div
        className="middle-start"
        data-aos="flip-down"
        data-aos-duration="500"
      >
        {/* <div className="images-start"></div> */}
        <div className="left-start">
          <h2>
            <FormattedMessage id="start-text2"  />
          </h2>
          <h3>
            <FormattedMessage id="start-text3"/>
          </h3>
          <p>
            <FormattedMessage
              id="start-text4"
            />
          </p>
          <button className="btn-banner">
            <FormattedMessage
              id="btn-start"
              defaultMessage="Start now for free"
            />
          </button>
        </div>
        <div className="right-start">
          <div className="line1">
            <div className="file-start">
              <div className="image1-start"></div>
              <span>
                <FormattedMessage
                  id="start-text5"
                />
              </span>
            </div>
            <div className="file-start">
              <div className="image2-start"></div>
              <span>
                <FormattedMessage
                  id="start-text6"
                />
              </span>
            </div>
            <div className="file-start">
              <div className="image3-start"></div>
              <span>
                <FormattedMessage id="start-text7" />
              </span>
            </div>
          </div>
          <div className="line2">
            <div className="file-start">
              <div className="image4-start"></div>
              <span>
                <FormattedMessage
                  id="start-text8"
                />
              </span>
            </div>
            <div className="file-start">
              <div className="image5-start"></div>
              <span>
                <FormattedMessage id="start-text9"/>
              </span>
            </div>
            <div className="file-start">
              <div className="image6-start"></div>
              <span>
                <FormattedMessage
                  id="start-text10"
                />
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Start;
