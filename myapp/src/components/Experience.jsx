import React from "react";
import "../App.css";

const Experience = () => {
  return (
    <div className="container py-5 experience-section">
      <h2 className="section-title">Experience</h2>

      <div className="experience-box shadow-sm p-4 mt-4">
        <h4>Web Development Intern</h4>
        <p className="text-muted">ABC Company | 2024</p>
        <p>
          Worked on frontend design, React components, UI/UX, API integration, 
          and responsive layouts. Collaborated with a team to build real-world projects.
        </p>
      </div>

      <div className="experience-box shadow-sm p-4 mt-4">
        <h4>Blockchain Project</h4>
        <p className="text-muted">Academic Project</p>
        <p>
          Built an Ethereum-based vaccine supply chain using Hardhat, Solidity, 
          smart contracts and React dashboard.
        </p>
      </div>
    </div>
  );
};

export default Experience;
