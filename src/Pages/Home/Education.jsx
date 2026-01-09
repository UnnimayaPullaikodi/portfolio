import { useState } from "react";

export default function Education() {
  const [activeTab, setActiveTab] = useState("education");

  return (
    <section className="qualification-section" id="qualification">
      <h2 className="qualification-title">Qualification</h2>

      {/* Tabs */}
      <div className="qualification-tabs">
        <span
          className={activeTab === "education" ? "active" : ""}
          onClick={() => setActiveTab("education")}
        >
          Education
        </span>
        <span
          className={activeTab === "work" ? "active" : ""}
          onClick={() => setActiveTab("work")}
        >
          Work experience
        </span>
      </div>

      {/* EDUCATION */}
      {activeTab === "education" && (
        <div className="qualification-container">
          <div className="qualification-content left">
            <h3>PG Diploma in Artificial Intelligence and Machine Learning</h3>
            <p>Lambton College in Toronto (CANADA)</p>
            <span>2024 May – 2026 Jan</span>
          </div>

          <div className="qualification-line">
            <span className="dot"></span>
            <span className="line"></span>
            <span className="dot"></span>
          </div>

          <div className="qualification-content right">
            <h3>Bachelors in Computer Science and Technology</h3>
            <p>APJ Abdul Kalam Technological University</p>
            <span>2018 – 2022</span>
          </div>
        </div>
      )}

      {/* WORK EXPERIENCE */}
      {activeTab === "work" && (
        <div className="qualification-container">
          <div className="qualification-content left">
            <h3>Software Engineer</h3>
            <p>Hitachi Solutions India Pvt. Ltd.</p>
            <span>2022 July – 2024 Feb</span>
          </div>

          <div className="qualification-line">
            <span className="dot"></span>
            <span className="line"></span>
          </div>

          <div className="qualification-content right">
            <h3>D365 CRM Developer</h3>
            <p>Plugins · JavaScript · Power Platform</p>
            <span>Enterprise Solutions</span>
          </div>
        </div>
      )}
    </section>
  );
}
