import React from "react";
import "../App.css";

const Contact = () => {
  return (
    <div className="container py-5 contact-section">
      <h2 className="section-title">Contact Me</h2>

      <form className="contact-form shadow-sm p-4 mt-4">
        <input type="text" placeholder="Your Name" className="form-control mb-3" />
        <input type="email" placeholder="Your Email" className="form-control mb-3" />
        <textarea rows="5" placeholder="Message" className="form-control mb-3"></textarea>
        <button className="btn btn-primary w-100 py-2">Send Message</button>
      </form>
    </div>
  );
};

export default Contact;
