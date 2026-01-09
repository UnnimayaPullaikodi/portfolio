import { useState, useEffect } from "react";

const projects = [
  {
    title: "Voice Biometric User Authentication System",
    description: [
      "Designed and developed a secure voice-based authentication system using the ECAPA-TDNN deep learning architecture to accurately identify and verify users.",
      "Implemented robust audio preprocessing techniques, including noise reduction and feature extraction.",
      "Optimized system performance by minimizing false acceptance and rejection rates.",
      "Integrated Pinecone vector database for scalable similarity search."
    ],
    image: "/img/voice biometrics.jpeg",
    link: "https://github.com/ps3399/Voice-Biometrics-Banking"
  },
  {
    title: "Future Learn Portal",
    description: [
      "Role-based learning platform showing Faculty, Moderator, and Student workflows.",
      "Secure access control and permission management.",
      "Automated notifications for approvals.",
      "Interactive dashboards for tracking progress."
    ],
    image: "/img/online portal.jpg",
    link: "#"
  },
  {
    title: "Risk Management System",
    description: [
      "Comprehensive risk management portal using Power Platform.",
      "Custom tables for risk data.",
      "Dynamic multi-step assessment forms.",
      "Power Automate workflows for approvals."
    ],
    image: "/img/risk management.jpg",
    link: "#"
  }
];

export default function Projects() {
  const slides = [
    projects[projects.length - 1], // clone LAST
    ...projects,
    projects[0] // clone FIRST
  ];

  const [current, setCurrent] = useState(1);
  const [transition, setTransition] = useState(true);

  const total = projects.length;

  const nextSlide = () => {
    setTransition(true);
    setCurrent((prev) => prev + 1);
  };

  const prevSlide = () => {
    setTransition(true);
    setCurrent((prev) => prev - 1);
  };

  // Handle seamless looping
  useEffect(() => {
    if (current === slides.length - 1) {
      setTimeout(() => {
        setTransition(false);
        setCurrent(1);
      }, 600);
    }

    if (current === 0) {
      setTimeout(() => {
        setTransition(false);
        setCurrent(total);
      }, 600);
    }
  }, [current, slides.length, total]);

  return (
    <section className="projects-section" id="projects">
      <div className="container">
        <h2 className="projects-title">Projects</h2>
        <p className="projects-subtitle">Most Recent Work</p>

        <div className="projects-wrapper">
          <button className="arrow left" onClick={prevSlide}>
            &#10094;
          </button>

          <div className="projects-content">
            <div
              className="projects-slider"
              style={{
                transform: `translateX(-${current * 100}%)`,
                transition: transition ? "transform 0.6s ease-in-out" : "none"
              }}
            >
              {slides.map((project, index) => (
                <div className="project-slide" key={index}>
                  <div className="project-image">
                    <img src={project.image} alt={project.title} />
                  </div>

                  <div className="project-details">
                    <h3>{project.title}</h3>
                    <ul>
                      {project.description.map((item, i) => (
                        <li key={i}>{item}</li>
                      ))}
                    </ul>

                    <a
                      href={project.link}
                      target="_blank"
                      rel="noreferrer"
                      className="project-btn"
                    >
                      View
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <button className="arrow right" onClick={nextSlide}>
            &#10095;
          </button>
        </div>

        {/* Dots */}
        <div className="project-dots">
          {projects.map((_, index) => (
            <span
              key={index}
              className={current - 1 === index ? "dot active" : "dot"}
              onClick={() => {
                setTransition(true);
                setCurrent(index + 1);
              }}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
