import React from "react";
import "./creating.scss";
import { FormattedMessage } from "react-intl";
import { IoPersonOutline } from "react-icons/io5";
import { IoCalendarOutline } from "react-icons/io5";
import { AiOutlineExclamation } from "react-icons/ai";

const Creating = () => {
  return (
    <div className="creating">
      <div className="left-creating">
        <div className="image1-creating"></div>
        <div data-aos="flip-left" className="image2-creating"></div>
      </div>
      <div className="right-creating">
        <span data-aos="fade-left">
          <FormattedMessage id="creating-text1"  />
        </span>
        <h1 data-aos="fade-left">
          <FormattedMessage
            id="creating-text2"
          />
        </h1>
        <div data-aos="zoom-out-left" className="file-creating">
          <p>
            <FormattedMessage id="creating-text3"/>
          </p>
          <div className="flex-creating">
            <div className="icon-creating">
              <IoPersonOutline />
            </div>
            <small>
              <FormattedMessage
                id="creating-text4"
              />
            </small>
          </div>
          <p>
            <FormattedMessage id="creating-text5"/>
          </p>
          <div className="flex-creating">
            <div className="icon-creating">
              <IoCalendarOutline />
            </div>
            <small>
              <FormattedMessage
                id="creating-text6"
              />
            </small>
          </div>
          <p>
            <FormattedMessage id="creating-text7" />
          </p>
          <div className="flex-creating1">
            <div className="icon-creating1">
              <AiOutlineExclamation className="a" />
            </div>
            <div className="text-creatingg">
              <small>
                <FormattedMessage
                  id="creating-text8"
                />
              </small>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Creating;
