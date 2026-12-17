import React, { useState } from "react";
import "./forgot.scss";
import { FormattedMessage } from "react-intl";
import Carousel from "react-elastic-carousel";
import { Data } from "../../shared/Navbar/data";
import { Link } from "react-router-dom";
import { AiFillEyeInvisible, AiFillEye } from "react-icons/ai";
import { VscUnlock } from "react-icons/vsc";
import { TfiEmail } from "react-icons/tfi";

const Forgott = () => {
  const [viewPassword, setViewPassword] = useState(false);

  return (
    <div className="forgot-container">
      <div className="left-login">
        <h1>
          <FormattedMessage id="login-text1"/>
        </h1>
        <Carousel itemsToShow={1}>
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
        </Carousel>
      </div>
      <div className="right-login">
        <div className="image1"></div>
        <div className="image2"></div>
        <div className="login-side">
          <div className="top-login">
            <h2>
              <FormattedMessage
                id="loginn-text3"
              />
            </h2>
            <div className="iteeem">
            {/* <p>
              <FormattedMessage
                id="loginn-text3"
              />{" "}
            </p> */}
            </div>
            <div className="social-media">
              <div className="media1"></div>
              <div className="media2"></div>
              <div className="media3"></div>
            </div>
          </div>
          <div className="middle-login">
            <h3>
              <FormattedMessage
                id="loginm-text5"
              />
            </h3>
            <div className="username">
              <span>
                {" "}
                <TfiEmail />{" "}
              </span>
              <input type="email" placeholder="Email address" />
            </div>
            {/* <h3>
              <FormattedMessage id="login-text6"/>
            </h3> */}
            {/* <div className="username">
              <span>
                {" "}
                <VscUnlock />{" "}
              </span>
              <input
                type={viewPassword ? "text" : "password"}
                placeholder="Password"
              />
              <small onClick={() => setViewPassword(!viewPassword)}>
                {viewPassword ? <AiFillEye /> : <AiFillEyeInvisible />}
              </small>
            </div> */}
            {/* <h3>
              <FormattedMessage id="logiin-text6"/>
            </h3>
            <div className="username">
              <span>
                {" "}
                <VscUnlock />{" "}
              </span>
              <input
                type={viewPassword ? "text" : "password"}
                placeholder="Confirm Password"
              />
              <small onClick={() => setViewPassword(!viewPassword)}>
                {viewPassword ? <AiFillEye /> : <AiFillEyeInvisible />}
              </small>
            </div> */}
           
            <button className="btn">
                <FormattedMessage id="submit" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Forgott;
