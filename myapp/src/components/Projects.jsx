import React from "react";
import "../App.css";

const Projects = () => {
  const projects = [
    {
      title: "React Portfolio Website",
      desc: "Personal portfolio built using React, Bootstrap and modern UI design.",
      img: "https://cdn-icons-png.flaticon.com/512/2721/2721295.png"
    },
    {
      title: "Blockchain Vaccine System",
      desc: "A secure blockchain-based supply chain project built using Ethereum + Hardhat.",
      img: "https://cdn-icons-png.flaticon.com/512/9451/9451074.png"
    },
    {
      title: "Multiplayer Snake & Ladder",
      desc: "Java-based game with sockets, UI, animations and multi-user support.",
      img: "https://cdn-icons-png.flaticon.com/512/685/685352.png"
    }
  ];

  return (
    <div className="container py-5 projects-section">
      <h2 className="section-title">My Projects</h2>

      <div className="row mt-4">
        {projects.map((p, i) => (
          <div className="col-md-4 mb-4" key={i}>
            <div className="project-card shadow-sm p-3">
              <img src={p.img} className="project-img" alt="" />
              <h4 className="mt-3">{p.title}</h4>
              <p>{p.desc}</p>
              <button className="btn btn-outline-primary">View Details</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Projects;
