import React from "react";

export default function Gallery() {
  const images = ["concert1", "concert2", "concert3", "concert4", "concert5", "concert6"];

  return (
    <section id="gallery" className="py-5 container text-center">
      <h2 className="fw-bold text-warning mb-4">Gallery</h2>
      <div className="row g-3">
        {images.map((img, i) => (
          <div key={i} className="col-md-4 col-sm-6">
            <img
              src={`https://picsum.photos/seed/${img}/600/400`}
              alt="Concert"
              className="img-fluid rounded shadow"
            />
          </div>
        ))}
      </div>
    </section>
  );
}
