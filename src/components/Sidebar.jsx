import React, { useState } from "react";
import { Layout, Menu } from "antd";
import Logo from "./UI/Logo.jsx";
import { Link } from "react-router-dom";
import LoginProfile from "./UI/LoginProfile.jsx";
import { IoBriefcaseOutline } from "react-icons/io5";

const { Sider } = Layout;

const Sidebar = () => {
  const [collapsed, setCollapsed] = useState(false);

  const menuItems = [
    {
      key: "1",
      label: <Link to="/home">Home</Link>,
      icon: <IoBriefcaseOutline />,
    },
    {
      key: "2",
      label: <Link to="/about">About Us</Link>,
      icon: <IoBriefcaseOutline />,
    },
  ];

  return (
    <Sider className="sideBar">
      <div className="innerBox">
        <Logo />
        <div className="sm-txt">Top Navigation</div>
        <Menu
          theme="dark"
          mode="inline"
          defaultSelectedKeys={["1"]}
          items={menuItems}
        />
      </div>
      <LoginProfile />
    </Sider>
  );
};

export default Sidebar;
