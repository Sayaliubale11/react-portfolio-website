import React from "react";
import "../App.css";

const Skills = () => {
  const skills = [
    "HTML", "CSS", "JavaScript", "ReactJS", "Bootstrap", 
    "Node.js", "Git & GitHub", "Figma", "Python", "UI/UX Design"
  ];

  return (
    <div className="container py-5 skills-section">
      <h2 className="section-title">My Skills</h2>

      <div className="row mt-4">
        {skills.map((skill, index) => (
          <div className="col-md-3 col-6 mb-4" key={index}>
            <div className="skill-box p-3 shadow-sm text-center">
              {skill}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Skills;
