import React from 'react'
import './entry.scss'
import { FormattedMessage } from "react-intl";
import { IoIosArrowRoundForward } from "react-icons/io"
const Entry = () => {
  return (
    <div className='entry'>
    <div data-aos="fade-right" className="left-entry">
   <h1>
     <FormattedMessage id="entry-text1" />
   </h1>
   <div className="text-gap">
   <span>
     <FormattedMessage
       id="entry-text4"
     />
   </span>
   </div>
   <div className="flex-entry">
     <p>
       <FormattedMessage id="entry-text3"/>
     </p>
     <IoIosArrowRoundForward />
   </div>
 </div>
   <div className="right-entry">
       <div className="image1-entry"></div>
       <div data-aos="flip-right" className="image2-entry"></div>
   </div>
</div>
  )
}

export default Entry