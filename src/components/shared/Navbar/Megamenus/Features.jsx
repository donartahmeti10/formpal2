import React from "react";
import "./megamenu.scss";
import { FormattedMessage } from "react-intl";
import { Data } from "../data";
import { Link } from "react-router-dom";
import { IoIosArrowRoundForward } from "react-icons/io";

const Features = () => {
  return (
    <div className="nav-megamenu features-megamenu">
      <div className="menu-links">
        <h5>
          <FormattedMessage
            id="formpal-features"
            defaultMessage="Formpal Features"
          />
        </h5>
        <div className="inner-links">
          {Data.map((props) => {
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
          View All <IoIosArrowRoundForward />
        </button>
      </div>

      <div className="right">
        <h5>
          <FormattedMessage
            id="other-services"
            defaultMessage="Other Services"
          />
        </h5>
        <div className="right-side-item">
          <h4>
            <FormattedMessage
              id="boost-productivity"
              defaultMessage="Boost Productivity "
            />
          </h4>
          <p>
            <FormattedMessage
              id="automated-tasks"
              defaultMessage="Automated Tasks "
            />
          </p>
          <h4>
            <FormattedMessage id="how-to" defaultMessage="How to ?" />
          </h4>
          <p>
            <FormattedMessage id="faq" defaultMessage="FAQ" />
          </p>
          <p>
            <FormattedMessage id="support-megamenu" defaultMessage="Support" />
          </p>

          <button className="btn">Contact now</button>
        </div>
      </div>
    </div>
  );
};

export default Features;
