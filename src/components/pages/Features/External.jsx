import React from 'react'
import './external.scss'
import { FormattedMessage } from "react-intl";
import { IoIosArrowRoundForward } from "react-icons/io";

const External = () => {
  return (
    <div className='external'>
         <div data-aos="fade-right" className="left-external">
        <div className="left-img-external">
          <div className="icon-external"></div>
          <div className="img-external"></div>
        </div>
        <h1>
          <FormattedMessage id="external-text1" />
        </h1>
        <div className="text-gap">
        <small>
          <FormattedMessage
            id="external-text2"
          />
        </small>
        <span>
          <FormattedMessage
            id="external-text3"
          />
        </span>
        </div>
        <div className="flex-external">
          <p>
            <FormattedMessage id="collection-text3" />
          </p>
          <IoIosArrowRoundForward />
        </div>
      </div>
        <div className="right-external">
            <div className="image1-external"></div>
            <div data-aos="flip-right" className="image2-external"></div>
        </div>
    </div>
  )
}

export default External