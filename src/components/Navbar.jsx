import React from "react";
import "../styles/Navbar.css";
import logo from "../../public/logo.png";

const Navbar = () => {
  return (
    <nav className="navbar">
      <div className="navbar-logo"><img src={logo} alt="" className="logo" /></div>
      <ul className="navbar-links">
        <li><a href="/">Home</a></li>
        <li><a href="https://www.GG3win.com/?s=1206&currency=BRL&type=2">Gg3win Login</a></li>
        <li><a href="https://www.GG3win.com/?s=1206&currency=BRL&type=2">Quick Links</a></li>
      </ul>
      <div className="navbar-btns">
        <a href="https://www.gg3win.com/?s=1206&currency=BRL&type=2" target="_blank" className="btn login-btn">Gg3win - Login</a>
        <a href="https://www.gg3win.com/?s=1206&currency=BRL&type=2" target="_blank" className="btn register-btn">Gg3win - Register</a>
      </div>
    </nav>
  );
};

export default Navbar;
