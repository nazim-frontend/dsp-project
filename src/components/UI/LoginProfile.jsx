import React, { useState } from "react";
import ProfilePic from "../../assets/profile-pic.png";
import feedbackIcon from "../../assets/feedback-icon.png";
import { Link } from "react-router-dom";
import { MoreOutlined } from "@ant-design/icons";
import { Flex } from "antd";
import { PiHandsPrayingBold } from "react-icons/pi";

export default function LoginProfile() {
  const [setting, setSetting] = useState(false);

  return (
    <div className="login-footer">
      <div className="ft-txt">Your details</div>
      <div className="feedback">
        <Link to="#">
          <PiHandsPrayingBold /> Submit feedback
        </Link>
      </div>
      <div className="toggle-wrapper">
        <input type="checkbox" id="mode-toggle" />
        <label htmlFor="mode-toggle" className="toggle-label">
          <span className="light">Light Mode</span>
          <span className="dark">Dark Mode</span>
        </label>
      </div>
      <div className="profile-box">
        <Flex gap="10px">
          <img src={ProfilePic} alt="Scaffoy" />
          <div>
            <p>Acme Inc</p>
            <p>Line 2</p>
          </div>
        </Flex>
        <MoreOutlined
          onClick={() => setSetting(!setting)}
          className="dotsIcon"
        />
        {setting && (
          <div className="setting-box">
            <div className="m-title">My account</div>
            <div className="setting-links">
              <Link to="/setting">Settings</Link>
            </div>
            <div className="logout">
              <Link to="/">Log out</Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
