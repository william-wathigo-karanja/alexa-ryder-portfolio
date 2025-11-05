import React from "react";

export default function Events() {
  const events = [
    { date: "Dec 12, 2025", venue: "The Echo Room", city: "Nairobi" },
    { date: "Jan 18, 2026", venue: "Crest Theatre", city: "Mombasa" },
    { date: "Feb 21, 2026", venue: "Riverside Stage", city: "Kisumu" },
  ];

  return (
    <section id="events" className="py-5 bg-dark text-center">
      <div className="container">
        <h2 className="fw-bold text-warning mb-4">Upcoming Shows</h2>
        {events.map((ev, i) => (
          <div key={i} className="card bg-secondary text-white mb-3">
            <div className="card-body d-flex justify-content-between align-items-center">
              <div>
                <strong>{ev.date}</strong>
                <div>{ev.venue} — {ev.city}</div>
              </div>
              <a href="#" className="btn btn-warning btn-sm fw-semibold text-dark">
                Get Tickets
              </a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
