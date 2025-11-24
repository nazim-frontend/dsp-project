import React from "react";
import { Menu, Layout } from "antd";
import {
  HomeOutlined,
  ShoppingOutlined,
  UserOutlined,
} from "@ant-design/icons";

const { Header } = Layout;

export default function Navbar() {
  const items = [
    {
      label: "Home",
      key: "home",
      icon: <HomeOutlined />,
    },
    {
      label: "Shop",
      key: "shop",
      icon: <ShoppingOutlined />,
    },
    {
      label: "Account",
      key: "account",
      icon: <UserOutlined />,
    },
  ];

  return <Menu mode="horizontal" items={items} />;
}
