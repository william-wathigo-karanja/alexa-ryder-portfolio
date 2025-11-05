import React from "react";
import { Link as ScrollLink } from "react-scroll";

export default function Hero() {
  return (
    <section
      id="home"
      className="vh-100 d-flex flex-column justify-content-center align-items-center text-center text-white"
      style={{
        backgroundImage: "url('https://picsum.photos/seed/music/1600/900')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        position: "relative",
      }}
    >
      <div className="position-absolute top-0 start-0 w-100 h-100" style={{ backgroundColor: "rgba(0,0,0,0.6)" }}></div>
      <div className="position-relative">
        <h1 className="display-3 fw-bold">Alexa Ryder</h1>
        <p className="fs-4 text-warning">Soulful. Electric. Unforgettable.</p>
        <ScrollLink
          to="music"
          smooth
          offset={-70}
          duration={600}
          className="btn btn-warning mt-3 fw-semibold"
          style={{ color: "#000" }}
        >
          Listen Now
        </ScrollLink>
      </div>
    </section>
  );
}
