import React from "react";
import { FaGithub, FaInstagram, FaTwitter, FaSpotify } from "react-icons/fa";

export default function Contact() {
  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Message sent (frontend only)");
    e.target.reset();
  };

  return (
    <section id="contact" className="py-5 container">
      <h2 className="fw-bold text-warning text-center mb-4">Get In Touch</h2>
      <div className="row">
        <div className="col-md-6 mb-4">
          <form onSubmit={handleSubmit}>
            <input type="text" className="form-control mb-3" placeholder="Name" required />
            <input type="email" className="form-control mb-3" placeholder="Email" required />
            <textarea className="form-control mb-3" rows="4" placeholder="Message"></textarea>
            <button type="submit" className="btn btn-warning fw-semibold text-dark">
              Send Message
            </button>
          </form>
        </div>
        <div className="col-md-6 text-center text-md-start">
          <p className="mb-2">Email: contact@alexaryder.com</p>
          <div className="d-flex justify-content-center justify-content-md-start gap-3 mt-3">
            <FaGithub size={25} />
            <FaInstagram size={25} />
            <FaTwitter size={25} />
            <FaSpotify size={25} />
          </div>
        </div>
      </div>
    </section>
  );
}
