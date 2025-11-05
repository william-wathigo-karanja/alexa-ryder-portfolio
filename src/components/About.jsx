import React from "react";

export default function About() {
  return (
    <section id="about" className="py-5 container">
      <div className="row align-items-center">
        <div className="col-md-4 text-center mb-4 mb-md-0">
          <img
            src="https://i.pravatar.cc/300"
            alt="Alexa Ryder"
            className="rounded-circle img-fluid border border-warning border-3"
          />
        </div>
        <div className="col-md-8">
          <h2 className="fw-bold text-warning mb-3">My Story</h2>
          <p>
            Alexa Ryder is a soulful singer-songwriter blending heartfelt vocals with electrifying performances.
            Her musical journey began at an early age, inspired by blues, soul, and modern pop influences.
          </p>
          <p>
            From intimate acoustic sessions to high-energy concerts, Alexa connects with audiences through her passion
            and authenticity.
          </p>
        </div>
      </div>
    </section>
  );
}
