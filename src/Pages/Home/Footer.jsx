import { Link } from "react-scroll";
import React from "react";

function Footer() {
  return (
    <footer className="footer--container">
      <div className="footer--link--container">

        {/* Brand */}
        <div className="footer--brand">
          <h2>Unnimaya</h2>
          <p>Software Engineer</p>
        </div>

        {/* Navigation Links */}
        <div className="footer--items">
          <ul>
            <li>
              <Link to="heroSection" smooth={true} duration={500}>
                Home
              </Link>
            </li>
            <li>
              <Link to="skills" smooth={true} duration={500}>
                Skills
              </Link>
            </li>
            <li>
              <Link to="projects" smooth={true} duration={500}>
              Projects
              </Link>
            </li>
            <li>
              <Link to="Contact" smooth={true} duration={500}>
                Contact
              </Link>
            </li>
          </ul>
        </div>

        {/* Social Icons */}
        <div className="footer--social--icon">
          <ul>
            <li>
              <a href="https://www.linkedin.com/" target="_blank" rel="noreferrer">
                <svg width="26" height="26" viewBox="0 0 24 24">
                  <path d="M4.98 3.5C4.98 4.88 3.88 6 2.5 6S0 4.88 0 3.5 1.12 1 2.5 1s2.48 1.12 2.48 2.5zM0 24h5V7H0v17zm7.5-17h4.8v2.3h.07c.67-1.27 2.3-2.6 4.73-2.6 5.06 0 6 3.33 6 7.67V24h-5v-7.93c0-1.9-.03-4.33-2.64-4.33-2.64 0-3.05 2.06-3.05 4.2V24h-5V7z" />
                </svg>
              </a>
            </li>

            <li>
              <a href="https://github.com/UnnimayaPullaikodi" target="_blank" rel="noreferrer">
                <svg width="26" height="26" viewBox="0 0 24 24">
                <path d="M12 2C6.48 2 2 6.58 2 12.26c0 4.5 2.87 8.32 6.84 9.67.5.1.68-.22.68-.48v-1.7c-2.78.62-3.37-1.37-3.37-1.37-.45-1.18-1.11-1.5-1.11-1.5-.9-.63.07-.62.07-.62 1 .07 1.52 1.05 1.52 1.05.89 1.56 2.34 1.11 2.9.85.09-.66.35-1.11.63-1.37-2.22-.26-4.56-1.14-4.56-5.07 0-1.12.39-2.03 1.03-2.74-.1-.26-.45-1.3.1-2.7 0 0 .84-.27 2.75 1.04A9.3 9.3 0 0112 6.84c.85 0 1.7.12 2.5.35 1.9-1.31 2.74-1.04 2.74-1.04.56 1.4.21 2.44.11 2.7.64.71 1.03 1.62 1.03 2.74 0 3.94-2.34 4.8-4.57 5.05.36.32.68.94.68 1.9v2.82c0 .27.18.59.69.48A10.01 10.01 0 0022 12.26C22 6.58 17.52 2 12 2z" />
                </svg>
              </a>
            </li>
          </ul>
        </div>
      </div>

      {/* Bottom */}
      <div className="footer--content--container">
        <p className="footer--content">
          © 2025 Unnimaya. All rights reserved.
        </p>
      </div>
    </footer>
  );
}

export default Footer;
