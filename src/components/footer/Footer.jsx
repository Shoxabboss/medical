import React from "react";
import "./Footer.css";
import {
  FaFacebookF,
  FaTwitter,
  FaInstagram,
  FaGooglePlusG,
  FaPaperPlane,
} from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-top">
        {/* Left */}
        <div className="footer-col brand">
          <h2 className="logo">MedClinic</h2>
          <p>
            Lorem ipsum dolor sit amet, <br />
            consectetur adipiscing elit.
          </p>

          <div className="socials">
            <FaFacebookF />
            <FaTwitter />
            <FaInstagram />
            <FaGooglePlusG />
          </div>
        </div>

        {/* Departments */}
        <div className="footer-col">
          <h4>Departments</h4>
          <ul>
            <li>Eye Care</li>
            <li>Skin Care</li>
            <li>Pathology</li>
            <li>Medical</li>
            <li>Dental</li>
          </ul>
        </div>

        {/* Useful Links */}
        <div className="footer-col">
          <h4>Useful Links</h4>
          <ul>
            <li>About</li>
            <li>Blog</li>
            <li>Contact</li>
            <li>Appointment</li>
          </ul>
        </div>

        {/* Services */}
        <div className="footer-col">
          <h4>Services</h4>
          <ul>
            <li>Emergency Services</li>
            <li>Qualified Doctors</li>
          </ul>

          <div className="newsletter">
            <input type="email" placeholder="Email address" />
            <button>
              <FaPaperPlane />
            </button>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        © Medclinic 2023. All rights reserved
      </div>
    </footer>
  );
};

export default Footer;
