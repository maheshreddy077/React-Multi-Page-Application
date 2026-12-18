import React from "react";
import "./Nav.css";
import { Link } from "react-router-dom";


const Nav = () => {
  return (
    <div className="n-container">
      <div className="nav">
        <Link to="/">Home</Link>
        <Link to="/Contact">Contact</Link>
        <Link to="/Clock">Clock</Link>
        <Link to="/Card">Cards</Link>
        <Link to="/Qr">Qr</Link>
        <Link to="/Products">Products</Link>
        <Link to="/Cart">Cart</Link>
      </div>
    </div>
  );
};

export default Nav;
