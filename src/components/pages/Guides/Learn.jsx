import React from 'react'
import'./learn.scss'
import { FormattedMessage } from "react-intl";
import { Learn1 } from './data-learn';
import { IoIosArrowRoundForward } from "react-icons/io";

const Learn = () => {
  return (
    <div className="ourlearn">
    <div className="top-learn">
      <button data-aos="fade-down">
        <FormattedMessage id="what-we-do"/>
      </button>
      <h3 data-aos="fade-left">
        <FormattedMessage
          id="ourfeaturess-title1"
        />
      </h3>
      <p  data-aos="fade-right"> 
        <FormattedMessage
          id="ourfeaturess-title2"
        />
      </p>
    </div>
    <div className="box-learn">
      {Learn1.map((props) => {
        return (
          <div key={props.id} className="boxes">
            <div className="wrapper">
              <div
                className="background"
                style={{ content: `url(${props.background})` }}
              ></div>{" "}
              <div
                className="icon"
                style={{ content: `url(${props.icon})` }}
              ></div>
            </div>
            <h3 className="title">{props.title}</h3>
            <span className="paragraf">{props.paragraf}</span>
            <div className="learn-more">
              <small><FormattedMessage id="learn-how" /></small> 

              <IoIosArrowRoundForward />
            </div>
          </div>
        );
      })}
    </div>
    <button className="view"><FormattedMessage id="view-more"/></button>
  </div>
  )
}

export default Learn