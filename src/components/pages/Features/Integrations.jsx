import React from 'react'
import './integrations.scss';
import { FormattedMessage } from "react-intl";
import { IoIosArrowRoundForward } from "react-icons/io";

const Integrations = () => {
  return (
    <div className="integrations">
      <div className="left-integrations">
        <div className="image1-integrations"></div>
        <div  data-aos="flip-left" className="image2-integrations"></div>
      </div>
      <div data-aos="fade-left" className="right-integrations">
        <div className="right-img-integrations">
          <div className="icon-integrations"></div>
          <div className="img-integrations"></div>
        </div>
        <h1>
          <FormattedMessage id="integrations-text1" />
        </h1>
        <div className="text-gap">
        <small>
          <FormattedMessage
            id="integrations-text2"
          />
        </small>
        <span>
          <FormattedMessage
            id="integrations-text3"
          />
        </span>
        </div>
        <div className="flex-integrations">
          <p>
            <FormattedMessage id="integrations-text4" />
          </p>
          <IoIosArrowRoundForward />
        </div>
      </div>
    </div>
  )
}

export default Integrations