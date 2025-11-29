import React from "react";
import "../App.css";

const Services = () => {
  const services = [
    {
      title: "Web Development",
      desc: "Responsive modern websites using React, HTML, CSS & Bootstrap.",
      icon: "https://cdn-icons-png.flaticon.com/512/906/906324.png"
    },
    {
      title: "UI/UX Design",
      desc: "Creative UI layouts, color themes, prototypes using Figma.",
      icon: "https://cdn-icons-png.flaticon.com/512/1829/1829586.png"
    },
    {
      title: "Frontend Optimization",
      desc: "Improving speed, animations, and mobile responsiveness.",
      icon: "https://cdn-icons-png.flaticon.com/512/1006/1006363.png"
    }
  ];

  return (
    <div className="container py-5 services-section">
      <h2 className="section-title">My Services</h2>

      <div className="row mt-4">
        {services.map((ser, index) => (
          <div className="col-md-4 mb-4" key={index}>
            <div className="service-card p-3 shadow-sm text-center">
              <img src={ser.icon} alt="" className="service-icon" />
              <h4 className="mt-3">{ser.title}</h4>
              <p>{ser.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Services;
