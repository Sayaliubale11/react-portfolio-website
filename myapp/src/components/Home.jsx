import React from "react";
import "../App.css";

const Home = () => {
  return (
    <div className="home-section container py-5">
      <div className="row align-items-center">
        
        <div className="col-md-6">
          <h1 className="home-title">Hi, I'm <span className="highlight">Sayali</span></h1>
          <h3 className="home-subtitle">Frontend Developer | React Developer | Designer</h3>
          <p className="home-desc">
            I create beautiful, modern, responsive websites using HTML, CSS, JavaScript, React,
            Bootstrap, and UI/UX design principles. Passionate about building real,
            creative digital experiences.
          </p>
          <button className="btn btn-primary px-4 py-2 mt-3">Download CV</button>
        </div>

        <div className="col-md-6 text-center">
          <img 
            src="https://cdn-icons-png.flaticon.com/512/4206/4206277.png"
            alt="profile"
            className="home-img"
          />
        </div>
      </div>
    </div>
  );
};

export default Home;
