import React, { useState, useEffect } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Experience from "./components/Experience";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import ParticleBackground from "./components/ParticleBackground";

function App() {
  const [theme, setTheme] = useState("dark-elegant"); // Options: 'dark-elegant', 'minimal-light', 'gradient-modern', 'cyberpunk'

  useEffect(() => {
    // Apply theme class to body
    document.body.className = theme;
  }, [theme]);

  // Set initial theme on mount
  useEffect(() => {
    document.body.className = "dark-elegant";
  }, []);

  return (
    <div className="relative min-h-screen overflow-x-hidden">
      <ParticleBackground />
      <Navbar theme={theme} setTheme={setTheme} />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default App;
