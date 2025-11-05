import React from "react";

export default function Music() {
  const tracks = ["Midnight Echoes", "Neon Heartstrings", "Paper Boats", "Runaway Lullaby"];

  return (
    <section id="music" className="py-5 bg-dark text-center">
      <div className="container">
        <h2 className="fw-bold text-warning mb-4">My Music</h2>
        <div className="ratio ratio-16x9 mb-4">
          <iframe
            src="https://open.spotify.com/embed/album/1DFixLWuPkv3KT3TnV35m3"
            allow="encrypted-media"
            title="Spotify Player"
          ></iframe>
        </div>
        <div className="row">
          {tracks.map((t) => (
            <div key={t} className="col-md-3 col-6 mb-3">
              <div className="p-3 bg-secondary rounded">
                <span className="fw-semibold">{t}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
