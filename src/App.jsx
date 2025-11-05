import React from "react";
import { Element } from "react-scroll";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Music from "./components/Music";
import Gallery from "./components/Gallery";
import Events from "./components/Events";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

function App() {
  return (
    <div style={{ backgroundColor: "#0d0d0d", color: "#fff" }}>
      <Navbar />
      <main className="pt-5">
        <Element name="home"><Hero /></Element>
        <Element name="about"><About /></Element>
        <Element name="music"><Music /></Element>
        <Element name="gallery"><Gallery /></Element>
        <Element name="events"><Events /></Element>
        <Element name="contact"><Contact /></Element>
      </main>
      <Footer />
    </div>
  );
}

export default App;
