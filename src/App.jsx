// ============================================================
// App.jsx — Root component
// Controls the intro → hero transition
// ============================================================
// HOW IT WORKS:
// 1. showHero starts as false
// 2. Intro component plays the car animation
// 3. After 5 seconds Intro calls onComplete()
// 4. onComplete sets showHero to true
// 5. Hero component fades in
// ============================================================

import { useState } from "react";
import Intro from "./components/Intro";
import Hero from "./components/Hero";

function App() {
  // showHero = false means intro is playing
  // showHero = true means hero is visible
  const [showHero, setShowHero] = useState(false);

  return (
    <main className="relative">
      {/* Intro plays first */}
      {!showHero && <Intro onComplete={() => setShowHero(true)} />}

      {/* Hero fades in after intro */}
      {showHero && (
        <div style={{ animation: "heroFadeIn 0.8s ease-out both" }}>
          <Hero />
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