import React, { useState } from "react";
import "./footer.scss";
import { FormattedMessage } from "react-intl";
import { TfiEmail } from "react-icons/tfi";
import { footer } from "./FooterData";
import { Link } from "react-router-dom";
import SelectLanguange from "../SelectLanguage/SelectLanguage";
import {
  FaFacebookF,
  FaLinkedinIn,
  FaYoutube,
  FaDribbble,
  FaBehance,
} from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";

const Footer = (props) => {
  const [email2, setEmail2] = useState("");

  return (
    <footer>
      <div className="blue-box1"></div>
      <div className="blue-box2"></div>
      <div className="top-footer">
        <div className="text-footer">
          <h3>
            <FormattedMessage
              id="top-text1"
            />
          </h3>
          <p>
            <FormattedMessage
              id="top-text2"
            />
          </p>
        </div>
        <div className="email-container">
          <span>
            <TfiEmail />
          </span>
          <input
            type="email"
            id="email2"
            name="email2"
            value={email2}
            onChange={(e) => setEmail2(e.target.value)}
            placeholder="example@formpal.io"
          />
          <button className="btn">Subscribe</button>
        </div>
      </div>
      <div className="middle-footer">
        <div className="follow-us">
          <div className="image-footer"></div>
          <small>
            <FormattedMessage
              id="middle-text1"
            />
          </small>
          <p>
            <FormattedMessage id="middle-text2"/>
          </p>
          <div className="bg-footer1">
            <div className="file-footer">
              <FaFacebookF />
            </div>
            <div className="file-footer">
              <FaLinkedinIn />
            </div>
            <div className="file-footer">
              <FaYoutube />
            </div>
            <div className="file-footer">
              <FaXTwitter />
            </div>
            <div className="file-footer">
              <FaDribbble />
            </div>
            <div className="file-footer">
              <FaBehance />
            </div>
          </div>
        </div>
        <div className="right-side-footer">
          {footer.map((props) => {
            return (
              <div className="links" key={props.id}>
                <h6>{props.title}</h6>
                <ul>
                  {props.links.map((li) => {
                    return <Link to={li.to}>{li.link}</Link>;
                  })}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
      <div className="bottom-footer">
        <div className="text-bottom">
          <h4>
            <FormattedMessage
              id="bottom-text1"
              defaultMessage="© 2023 - Formpal - All Rights Reserved."
            />
          </h4>
        </div>
        <div className="right-side-bottom">
          <SelectLanguange
            setLanguage={props.setLanguage}
            language={props.language}
          />
        </div>
      </div>
    </footer>
  );
};

export default Footer;
