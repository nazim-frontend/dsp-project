import React from "react";
import MainLogo from "../../assets/logo.png";
import { Link } from "react-router-dom";
export default function Logo() {
  return (
    <div className="logo">
      <Link to="/home">
        <img src={MainLogo} alt="Scaffoy" />
      </Link>
    </div>
  );
}
