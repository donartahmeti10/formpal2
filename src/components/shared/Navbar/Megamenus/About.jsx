import React from "react";
import "./megamenu.scss";
import { FormattedMessage } from "react-intl";
import { Data1 } from "../data";
import { Link } from "react-router-dom";
import { IoIosArrowRoundForward } from "react-icons/io";

const About = () => {
  return (
    <div className="nav-megamenu about-megamenu">
      <div className="menu-links">
        <h5>
          <FormattedMessage
            id="Aboutt"
            defaultMessage="About"
          />
        </h5>
        <div className="inner-links">
          {Data1.map((props) => {
            return (
              <Link key={props.id} to={props.to} className="menu-main-link">
                <div className="main">
                  <div className="icon-container">
                    <div className="circle"></div>
                    <div
                      className="icon"
                      style={{ content: `url(${props.icon})` }}
                    ></div>
                  </div>
                  <div className="wrapper">
                    <div className="title">
                      <h3>{props.title}</h3>
                    </div>
                    <div className="paragraf">
                      <p>{props.paragraf}</p>
                    </div>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
        <button className="btn-one">
          <FormattedMessage id="view-all" /> <IoIosArrowRoundForward />
        </button>
      </div>

      <div className="right">
        <h5>
          <FormattedMessage
            id="user-guides"
            defaultMessage="User Guides"
          />
        </h5>
        <div className="right-side">
        <div className="bg"></div>
        <div className="shadow-mg"></div>
        <div className="all-text">
        <div className="icon-mg"></div>
        <h4><FormattedMessage id="formpal-best-practices" defaultMessage='Formpal Best Practices' /></h4>
        <span><FormattedMessage id="text-megamenu1" defaultMessage='Explore tutorials on form-building, calculations, payment, data integrations and more.' /></span>
        <button className="btn-mg"><FormattedMessage id="learn-more" /></button>
        </div>
        </div>
      </div>
    </div>
  );
};

export default About;
