import React from "react";

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="text-center py-3 border-top border-secondary">
      <small className="text-muted">
        © {year} Alexa Ryder. All rights reserved.
      </small>
    </footer>
  );
}
