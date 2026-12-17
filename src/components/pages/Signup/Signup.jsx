import React, { useState } from "react";
import "./signup.scss";
import { FormattedMessage } from "react-intl";
import { TfiEmail } from "react-icons/tfi";
import { IoPersonOutline } from "react-icons/io5";
import { TfiWorld } from "react-icons/tfi";
import { FaCity } from "react-icons/fa";
import { IoChatbox } from "react-icons/io5";
import { FaPhoneAlt } from "react-icons/fa";
import { FaFacebookMessenger } from "react-icons/fa6";
import Carousel from "react-elastic-carousel";
import { Data3 } from "../../shared/Navbar/data";
import { Link } from "react-router-dom";

const Signup = () => {
  return (
    <div className="signup">
      <div className="left-signup">
        <div className="top-signup">
          <h1>
            <FormattedMessage id="signup-text1" />
          </h1>
          <p>
            <FormattedMessage
              id="signup-text2"
            />
            <Link to='/login' className="login">Log in</Link>
          </p>
          <h4>
            <FormattedMessage
              id="signup-text3"
            />
          </h4>
          <p>
            <FormattedMessage
              id="signup-text4"
            />
          </p>
          <div className="name">
            <div className="first">
              <small>
                <FormattedMessage
                  id="signup-text5"
                />
              </small>
              <div className="username">
                <span>
                  <IoPersonOutline />
                </span>
                <input type="name" />
              </div>
            </div>
            <div className="first">
              <small>
                <FormattedMessage
                  id="signup-text6"
                />
              </small>
              <div className="username">
                <span>
                  <IoPersonOutline />
                </span>
                <input type="name" />
              </div>
            </div>
          </div>

          <div className="name">
            <div className="first">
              <small>
                <FormattedMessage id="signup-text7" />
              </small>
              <div className="username">
                <span>
                  <TfiWorld />
                </span>
                <input type="email" />
              </div>
            </div>
            <div className="first">
              <small>
                <FormattedMessage id="signup-text8" />
              </small>
              <div className="username">
                <span>
                  <FaCity />
                </span>
                <input type="name" />
              </div>
            </div>
          </div>

          <div className="adress">
            <small>
              <FormattedMessage id="signup-text9" defaultMessage="Address" />
            </small>
            <div className="username1">
              <input />
            </div>
          </div>

          <div className="name">
            <div className="first">
              <small>
                <FormattedMessage id="signup-text10"/>
              </small>
              <div className="username">
                <span>
                  {" "}
                  <TfiEmail />{" "}
                </span>
                <input type="email" />
              </div>
            </div>
            <div className="first">
              <small>
                <FormattedMessage id="signup-text11" />
              </small>
              <div className="username">
                <span>
                  <FaPhoneAlt />
                </span>
                <input type="name" />
              </div>
            </div>
          </div>

          <div className="name">
            <div className="first">
              <small>
                <FormattedMessage
                  id="signup-text12"
                />
              </small>
              <div className="username">
                <span>
                  <IoChatbox />
                </span>
                <input type="email" />
              </div>
            </div>
            <div className="first">
              <small>
                <FormattedMessage
                  id="signup-text13"
                />
              </small>
              <div className="username">
                <span>
                  <FaFacebookMessenger />
                </span>
                <input type="name" />
              </div>
            </div>
          </div>

          <div className="last-row">
            <div className="terms">
              <h5>
                <FormattedMessage
                  id="last-row1"
                />{" "}
                <h4>
                  <FormattedMessage
                    id="last-row2"
                  />
                </h4>
              </h5>
              <h5>
                <FormattedMessage
                  id="last-row3"
                />
              </h5>
            </div>
            <div className="button-lastrow">
              <button className="btn">Sign Up</button>
            </div>
          </div>
        </div>
      </div>
      <div className="right-signup">
        <div className="image1-signup"></div>
        <div className="image2-signup"></div>
        <div className="right-carousel">
          <h1>
            <FormattedMessage id="login-text1" defaultMessage="Features!" />
          </h1>
          <Carousel itemsToShow={1}>
            <div className="inner-links">
              {Data3.map((props) => {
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
          </Carousel>
        </div>
      </div>
    </div>
  );
};

export default Signup;
