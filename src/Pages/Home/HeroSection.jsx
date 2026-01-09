import React from "react";

export default function HeroSection() {
  return (
    <section id="heroSection" className="hero--section">
      <div className="hero--container">

        {/* LEFT SOCIAL ICONS */}
        <div className="hero--socials">

          {/* LinkedIn */}
          <a
            href="https://www.linkedin.com/in/your-profile"
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
            className="hero--social-icon"
          >
          <svg
            width="22"
            height="22"
            viewBox="0 0 24 24"
            fill="currentColor"
            xmlns="http://www.w3.org/2000/svg"
          >
          <path d="M4.98 3.5C4.98 4.88 3.86 6 2.5 6S0 4.88 0 3.5 1.12 1 2.5 1 4.98 2.12 4.98 3.5zM.2 8h4.6v16H.2V8zm7.3 0h4.4v2.2h.1c.6-1.1 2.1-2.2 4.3-2.2 4.6 0 5.4 3 5.4 6.9V24h-4.6v-7.6c0-1.8 0-4.2-2.6-4.2-2.6 0-3 2-3 4.1V24H7.5V8z" />
          </svg>
          </a>

          {/* GitHub */}
          <a
            href="https://github.com/UnnimayaPullaikodi"
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
            className="hero--social-icon"
          >
            <svg
              width="22"
              height="22"
              viewBox="0 0 24 24"
              fill="currentColor"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path d="M12 2C6.48 2 2 6.58 2 12.26c0 4.5 2.87 8.32 6.84 9.67.5.1.68-.22.68-.48v-1.7c-2.78.62-3.37-1.37-3.37-1.37-.45-1.18-1.11-1.5-1.11-1.5-.9-.63.07-.62.07-.62 1 .07 1.52 1.05 1.52 1.05.89 1.56 2.34 1.11 2.9.85.09-.66.35-1.11.63-1.37-2.22-.26-4.56-1.14-4.56-5.07 0-1.12.39-2.03 1.03-2.74-.1-.26-.45-1.3.1-2.7 0 0 .84-.27 2.75 1.04A9.3 9.3 0 0112 6.84c.85 0 1.7.12 2.5.35 1.9-1.31 2.74-1.04 2.74-1.04.56 1.4.21 2.44.11 2.7.64.71 1.03 1.62 1.03 2.74 0 3.94-2.34 4.8-4.57 5.05.36.32.68.94.68 1.9v2.82c0 .27.18.59.69.48A10.01 10.01 0 0022 12.26C22 6.58 17.52 2 12 2z" />
            </svg>
          </a>

        </div>

        {/* CENTER CONTENT */}
        <div className="hero--section--content">
          <p className="section--intro">Hi, I’m</p>

          <h1 className="hero--name">
            Unnimaya <br /> Pullaikodi
          </h1>

          <h3 className="hero--role">
            Software Engineer | AI & ML Enthusiast
          </h3>

          <p className="hero--section-description">
            Blending software engineering with AI and machine learning,
            I enjoy building scalable and intelligent solutions.
          </p>

          <button className="btn btn-primary">
            Contact Me →
          </button>
        </div>

        {/* RIGHT IMAGE */}
        <div className="hero--image-wrapper">
          {/* keep your SVG blob + image here */}
        </div>

      </div>
    </section>
  );
}
