import React from "react";
import "../styles/Footer.css";
import logo from "../../public/logo.png";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-top">
        <div className="footer-about">
          <img src={logo} alt="gg3win Logo" className="footer-logo" />
          <p>
            gg3win Game is an online gaming platform that offers a variety of
            skill-based and entertainment-focused games for users looking to
            enjoy digital gameplay in a safe and user-friendly environment.
          </p>
        </div>

        <div className="footer-links">
          <h3>Quick Links</h3>
          <ul>
            <li><a href="#blogs">Blogs</a></li>
            <li><a href="#about">About us</a></li>
            <li><a href="#privacy">Privacy Policy</a></li>
            <li><a href="#terms">Terms & Condition</a></li>
            <li><a href="#disclaimer">Disclaimer</a></li>
          </ul>
        </div>

        <div className="footer-blogs">
          <h3>Trending Blogs</h3>
          <ul>
            <li><a href="#colour">How gg3win Colour Trading Works?</a></li>
            <li><a href="#login">How to Login to gg3win Game Safely</a></li>
            <li><a href="#tutorial">Step-by-Step Tutorial: How to Start Playing</a></li>
            <li><a href="#refer">gg3win Referral Program: Earn More with Invite & Win</a></li>
            <li><a href="#rules">How to Play gg3win Game: Rules & Strategies</a></li>
          </ul>
        </div>
      </div>
      <div className="footer-bottom">
        <p>© 2025 gg3win. All Rights Reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
