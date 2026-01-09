import { useState } from "react";

export default function MySkills() {
  const [open, setOpen] = useState("programming");

  const toggle = (section) => {
    setOpen(open === section ? null : section);
  };

  return (
    <section className="skills--section" id="skills">
      <p className="section--title">Skills</p>
      <h2 className="skills--heading">My technical level</h2>

      <div className="skills--container">
        {/* LEFT COLUMN */}
        <div className="skills--column">
          {/* Programming */}
          <div className="skills--block">
            <div
              className="skills--header"
              onClick={() => toggle("programming")}
            >
              <h3>Programming Languages</h3>
              <span className={open === "programming" ? "rotate" : ""}>⌄</span>
            </div>

            {open === "programming" && (
              <div className="skills--content">
                <Skill name="Python" percent="70%" />
                <Skill name="C#" percent="60%" />
                <Skill name="HTML" percent="70%" />
                <Skill name="JavaScript" percent="50%" />
                <Skill name="CSS" percent="60%" />
                <Skill name="Liquid" percent="60%" />
              </div>
            )}
          </div>

          {/* Database */}
          <div className="skills--block">
            <div
              className="skills--header"
              onClick={() => toggle("Microsoft Dynamics 365")}
            >
              <h3>Microsoft Dynamics 365 / CRM</h3>
              <span className={open === "Microsoft Dynamics 365 " ? "rotate" : ""}>⌄</span>
            </div>
            {open === "Microsoft Dynamics 365" && (
              <div className="skills--content">
                <Skill name="Dynamics 365 CRM" percent="90%" />
                <Skill name="Plugins" percent="70%" />
                <Skill name="Customizations" percent="50%" />
                <Skill name="XRM Toolbox" percent="60%" />
              </div>
            )}
          </div>
        </div>

        {/* RIGHT COLUMN */}
        <div className="skills--column">
          <div className="skills--block">
            <div className="skills--header" onClick={() => toggle("AI/ML and Cloud Technologies")}>
              <h3>AI/ML and Cloud Technologies</h3>
              <span className={open === "AI/ML and Cloud Technologies" ? "rotate" : ""}>⌄</span>
            </div>
            {open === "AI/ML and Cloud Technologies" && (
              <div className="skills--content">
                <Skill name="Data Analytics" percent="90%" />
                <Skill name="Data Visualization" percent="70%" />
                <Skill name="Machine Learning" percent="50%" />
              </div>
            )}
          </div>

          <div className="skills--block">
            <div className="skills--header" onClick={() => toggle("Power Platform")}>
              <h3>Power Platform</h3>
              <span className={open === "Power Platform" ? "rotate" : ""}>⌄</span>
            </div>
            {open === "Power Platform" && (
              <div className="skills--content">
                <Skill name="Power Apps" percent="90%" />
                <Skill name="Power Automate" percent="70%" />
                <Skill name="Power Pages" percent="50%" />
                <Skill name="Power BI" percent="60%" />
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

/* Progress bar component */
function Skill({ name, percent }) {
  return (
    <div className="skill">
      <div className="skill--info">
        <span>{name}</span>
        <span>{percent}</span>
      </div>
      <div className="skill--bar">
        <div className="skill--progress" style={{ width: percent }}></div>
      </div>
    </div>
  );
}
