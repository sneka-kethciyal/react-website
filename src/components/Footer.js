import React from "react";
import "./Footer.css";

function Footer() {
  return (
    <footer className="footer">

      <div className="footer-container">

        {/* Logo Section */}
        <div className="footer-section">
          <h2 className="footer-logo">🎬 MovieZone</h2>
          <p>
            Your ultimate destination for booking the latest movies online.
            Enjoy the best cinema experience with us.
          </p>
        </div>

        {/* Quick Links */}
        <div className="footer-section">
          <h3>Quick Links</h3>
          <ul>
            <li>Home</li>
            <li>Movies</li>
            <li>Offers</li>
            <li>Contact</li>
          </ul>
        </div>

        {/* Categories */}
        <div className="footer-section">
          <h3>Categories</h3>
          <ul>
            <li>Action</li>
            <li>Comedy</li>
            <li>Drama</li>
            <li>Romance</li>
          </ul>
        </div>

        {/* Contact */}
        <div className="footer-section">
          <h3>Contact</h3>
          <ul>
            <li>Email: support@moviezone.com</li>
            <li>Phone: +91 98765 43210</li>
            <li>Chennai, India</li>
          </ul>
        </div>

      </div>

      <div className="footer-bottom">
        © {new Date().getFullYear()} MovieZone. All rights reserved.
      </div>

    </footer>
  );
}

export default Footer;
