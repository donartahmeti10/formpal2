import React from 'react'
import './import.scss'
import { FormattedMessage } from "react-intl";
import { IoIosArrowRoundForward } from "react-icons/io";

const Import = () => {
  return (
    <div className="import">
    <div className="left-import">
      <div className="image1-import"></div>
      <div data-aos="flip-left" className="image2-import"></div>
    </div>
    <div data-aos="fade-right" className="right-import">
      <h1>
        <FormattedMessage id="import-text1" />
      </h1>
      <div className="text-gap">
      <span>
        <FormattedMessage
          id="import-text4"
        />
      </span>
      </div>
      <div className="flex-import">
        <p>
          <FormattedMessage id="entry-text3" />
        </p>
        <IoIosArrowRoundForward />
      </div>
    </div>
  </div>
  )
}

export default Import