import React from "react";
import { Layout } from "antd";
import { Link } from "react-router-dom";
import Silk from "../components/UI/Silk";
import Google from "../assets/google.png";
import Microsoft from "../assets/microsoft.png";
export default function Login() {
  return (
    <Layout className="login-layout">
      <Silk
        speed={5}
        scale={1}
        color="#2636ec"
        noiseIntensity={1.5}
        rotation={0}
      />
      <div className="login-box">
        <div className="login-title">Login</div>
        <div className="single-btn">
          <Link to="/home">
            <img src={Google} alt="Login with google" /> Continue with Google
          </Link>
          <Link to="/home">
            <img src={Microsoft} alt="Login with microsoft" /> Continue with
            Microsoft
          </Link>
        </div>
        <div className="sm-txt1">
          By singing up you agree to the{" "}
          <Link to="/terms">Terms of Service</Link> and{" "}
          <Link to="/privacy">Privacy Policy</Link>, including{" "}
          <Link to="/cookies">Cookie Use</Link>.
        </div>
      </div>
    </Layout>
  );
}
