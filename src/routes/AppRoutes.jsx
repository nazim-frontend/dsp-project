import Home from "../pages/Home.jsx";
import About from "../pages/About.jsx";
import { Routes, Route, useLocation } from "react-router-dom";
import Sidebar from "../components/Sidebar.jsx";
import { Layout } from "antd";
import Login from "../pages/Login.jsx";
import { ConfigProvider } from "antd";
import { useEffect, useState } from "react";
function AppRoutes() {
  const location = useLocation();
  const [showSidebar, setShowSidebar] = useState(false);
  useEffect(() => {
    setShowSidebar(
      location.pathname === "/home" || location.pathname === "/about"
    );
  }, [location.pathname]);
  return (
    <>
      <ConfigProvider
        theme={{
          token: {
            colorPrimary: "#171717",
            fontFamily: "Inter, sans-serif",
          },
        }}>
        <Layout hasSider>
          {showSidebar && <Sidebar />}
          <Routes>
            <Route path="/" element={<Login />} />
            <Route path="/home" element={<Home />} />
            <Route path="/about" element={<About />} />
          </Routes>
        </Layout>
      </ConfigProvider>
    </>
  );
}

export default AppRoutes;
