import React, { useState } from "react";
import "./login.scss";
import { FormattedMessage } from "react-intl";
import Carousel from "react-elastic-carousel";
import { Data } from "../../shared/Navbar/data";
import { Link } from "react-router-dom";
import { AiFillEyeInvisible, AiFillEye } from "react-icons/ai";
import { VscUnlock } from "react-icons/vsc";
import { TfiEmail } from "react-icons/tfi";

const Login = () => {
  const [viewPassword, setViewPassword] = useState(false);

  return (
    <div className="login-container">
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
                id="login-text2"
              />
            </h2>
            <div className="iteeem">
            <p>
              <FormattedMessage
                id="login-text3"
              />{" "}
              <Link to='/signup' className="signup">Sign up</Link>
            </p>
            </div>
            <div className="social-media">
              <div className="media1"></div>
              <div className="media2"></div>
              <div className="media3"></div>
            </div>
            <span>
              <FormattedMessage
                id="login-text4"
              />
            </span>
          </div>
          <div className="middle-login">
            <h3>
              <FormattedMessage
                id="login-text5"
              />
            </h3>
            <div className="username">
              <span>
                {" "}
                <TfiEmail />{" "}
              </span>
              <input type="email" placeholder="Email address" />
            </div>
            <h3>
              <FormattedMessage id="login-text6"/>
            </h3>
            <div className="username">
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
            </div>
            <Link to='/forgot' className="p">
              <FormattedMessage
                id="login-text7"
              />
            </Link>
            <button className="btn">Log in</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
