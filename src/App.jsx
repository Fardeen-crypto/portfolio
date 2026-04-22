// ============================================================
// App.jsx — Root component
// Controls intro → portfolio transition
// All sections are imported and rendered here
// ============================================================

import { useState } from "react";
import Intro from "./components/Intro";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Experience from "./components/Experience";
import Contact from "./components/Contact";

function App() {
  const [showPortfolio, setShowPortfolio] = useState(false);

  return (
    <main>
      {!showPortfolio && <Intro onComplete={() => setShowPortfolio(true)} />}

      {showPortfolio && (
        <div style={{ animation: "heroFadeIn 0.8s ease-out both" }}>
          <Hero />
          <About />
          <Skills />
          <Projects />
          <Experience />
          <Contact />
        </div>
      )}

      <style>{`
        @keyframes heroFadeIn {
          from { opacity: 0; transform: scale(0.97); }
          to   { opacity: 1; transform: scale(1); }
        }
      `}</style>
    </main>
  );
}

export default App;
