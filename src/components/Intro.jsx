// ============================================================
// Intro.jsx — Fully Responsive Car Intro Screen
// Works on mobile, tablet, and desktop
// ============================================================

import { useEffect } from "react";
import mcLaren from "../assets/mclaren.png";

const Intro = ({ onComplete }) => {

  useEffect(() => {
    // Engine rev sound
    const playEngineSound = () => {
      try {
        const ctx = new (window.AudioContext || window.webkitAudioContext)();
        const layers = [
          { freq: 50, duration: 1.8, volume: 0.15, delay: 0, multiplier: 3.2 },
          { freq: 80, duration: 1.4, volume: 0.10, delay: 0.1, multiplier: 2.8 },
          { freq: 120, duration: 1.0, volume: 0.06, delay: 0.2, multiplier: 2.4 },
        ];
        layers.forEach(({ freq, duration, volume, delay, multiplier }) => {
          const o = ctx.createOscillator();
          const g = ctx.createGain();
          const w = ctx.createWaveShaper();
          const c = new Float32Array(512);
          for (let i = 0; i < 512; i++) {
            const x = (i * 2) / 512 - 1;
            c[i] = (x * (Math.abs(x) + 0.2)) / (x * x * 0.5 + 0.8);
          }
          w.curve = c;
          o.connect(w); w.connect(g); g.connect(ctx.destination);
          o.type = "sawtooth";
          const t = ctx.currentTime + delay;
          o.frequency.setValueAtTime(freq, t);
          o.frequency.exponentialRampToValueAtTime(freq * multiplier, t + duration * 0.35);
          o.frequency.exponentialRampToValueAtTime(freq * 1.8, t + duration);
          g.gain.setValueAtTime(0, t);
          g.gain.linearRampToValueAtTime(volume, t + 0.06);
          g.gain.exponentialRampToValueAtTime(0.001, t + duration + 0.1);
          o.start(t); o.stop(t + duration + 0.2);
        });
      } catch (e) { }
    };

    const soundTimer = setTimeout(playEngineSound, 400);
    const doneTimer = setTimeout(onComplete, 5000);
    return () => { clearTimeout(soundTimer); clearTimeout(doneTimer); };
  }, [onComplete]);

  return (
    <div className="intro-wrapper">

      {/* Background effects */}
      <div className="intro-bg">
        <div className="intro-scanlines" />
        {[30, 48, 62, 75].map((top, i) => (
          <div key={i} className="intro-speed-line" style={{ top: `${top}%`, animationDuration: `${0.4 + i * 0.06}s`, animationDelay: `${i * 0.15}s` }} />
        ))}
        <div className="intro-road" />
        <div className="intro-road-dashes" />
      </div>

      {/* Car */}
      <div className="intro-car-track">
        <div className="intro-car">
          <div className="intro-headlight" />
          <div className="intro-dust">
            <div className="intro-dust-p" style={{ width: 10, height: 10, animationDelay: "0.5s" }} />
            <div className="intro-dust-p" style={{ width: 6, height: 6, animationDelay: "0.7s" }} />
          </div>
          <img src={mcLaren} alt="McLaren P1 GTR" className="intro-car-img" />
        </div>
      </div>

      {/* Center text */}
      <div className="intro-text">
        <p className="intro-label">LOADING PORTFOLIO</p>
        <h1 className="intro-title">MF<span className="intro-title-accent">.DEV</span></h1>
        <p className="intro-subtitle">BUILT FOR PERFORMANCE</p>
        <div className="intro-bar-track">
          <div className="intro-bar-fill" />
        </div>
      </div>

      <style>{`
        .intro-wrapper {
          position: fixed;
          inset: 0;
          z-index: 50;
          background: #020202;
          display: flex;
          align-items: center;
          justify-content: center;
          overflow: hidden;
          animation: introFadeOut 0.8s ease-in-out 4.2s both;
        }
        .intro-bg {
          position: absolute;
          inset: 0;
          pointer-events: none;
          overflow: hidden;
        }
        .intro-scanlines {
          position: absolute;
          inset: 0;
          background: repeating-linear-gradient(0deg,transparent,transparent 2px,rgba(0,0,0,0.15) 2px,rgba(0,0,0,0.15) 4px);
        }
        .intro-speed-line {
          position: absolute;
          left: 0; right: 0;
          height: 1px;
          background: linear-gradient(90deg, rgba(240,165,0,0.6), transparent);
          animation: speedLineIntro linear infinite;
        }
        .intro-road {
          position: absolute;
          left: 0; right: 0;
          bottom: 18%;
          height: 1px;
          background: linear-gradient(90deg,transparent,rgba(240,165,0,0.15),transparent);
          animation: roadFlash 4.5s ease-in-out both;
        }
        .intro-road-dashes {
          position: absolute;
          left: 0; right: 0;
          bottom: calc(18% - 18px);
          height: 1px;
          background: repeating-linear-gradient(90deg,rgba(255,255,255,0.04) 0px,rgba(255,255,255,0.04) 40px,transparent 40px,transparent 80px);
          animation: groundMove 0.3s linear infinite;
        }

        /* Car track sits at the road level */
        .intro-car-track {
          position: absolute;
          left: 0; right: 0;
          bottom: 18%;
          display: flex;
          align-items: flex-end;
          animation: carDrive 3.8s cubic-bezier(0.4,0,0.6,1) 0.3s both;
        }
        .intro-car {
          position: relative;
          display: inline-block;
          flex-shrink: 0;
        }
        .intro-headlight {
          position: absolute;
          right: -120px;
          top: 30%;
          width: 130px;
          height: 35px;
          background: linear-gradient(90deg,rgba(240,165,0,0.25),transparent);
          border-radius: 0 50% 50% 0;
          animation: headlightBeamIntro 3.8s ease-in-out 0.3s both;
        }
        .intro-dust {
          position: absolute;
          left: -8px;
          bottom: 8px;
          display: flex;
          gap: 4px;
        }
        .intro-dust-p {
          border-radius: 50%;
          background: rgba(180,180,180,0.15);
          animation: dustParticle 0.9s ease-out infinite;
        }
        /* Responsive car image size */
        .intro-car-img {
          display: block;
          height: clamp(70px, 14vw, 140px);
          filter: drop-shadow(0 4px 20px rgba(240,165,0,0.5)) drop-shadow(-8px 0 30px rgba(240,165,0,0.2)) brightness(1.1) contrast(1.1);
        }

        /* Center text */
        .intro-text {
          position: relative;
          z-index: 10;
          text-align: center;
          font-family: monospace;
          animation: engineRevIntro 4.5s ease-in-out 0.3s both;
        }
        .intro-label {
          font-size: clamp(8px, 2vw, 11px);
          color: #f0a500;
          letter-spacing: clamp(3px, 1vw, 6px);
          text-transform: uppercase;
          animation: textRevealIntro 0.8s ease-out 0.6s both;
          opacity: 0;
        }
        .intro-title {
          font-size: clamp(28px, 8vw, 52px);
          font-weight: 900;
          color: #ffffff;
          letter-spacing: clamp(2px, 1vw, 4px);
          margin-top: 8px;
          animation: textRevealIntro 0.8s ease-out 0.9s both;
          opacity: 0;
        }
        .intro-title-accent { color: #f0a500; }
        .intro-subtitle {
          font-size: clamp(7px, 1.5vw, 9px);
          color: white;
          letter-spacing: clamp(2px, 1vw, 5px);
          text-transform: uppercase;
          margin-top: 6px;
          animation: textRevealIntro 0.8s ease-out 1.2s both;
          opacity: 0;
        }
        .intro-bar-track {
          width: clamp(100px, 30vw, 160px);
          height: 2px;
          background: #0d0d0d;
          margin: 16px auto 0;
          overflow: hidden;
          animation: fadeInEl 0.4s ease-out 1.4s both;
          opacity: 0;
        }
        .intro-bar-fill {
          height: 100%;
          background: linear-gradient(90deg,#f0a500,#ff6b00);
          animation: statusBar 2.5s ease-out 1.5s both;
          width: 0;
        }

        /* Keyframes */
        @keyframes carDrive {
          0%   { transform: translateX(-120vw); opacity: 0; }
          10%  { opacity: 1; }
          70%  { transform: translateX(10vw);  opacity: 1; }
          88%  { transform: translateX(110vw); opacity: 0.5; }
          100% { transform: translateX(200vw); opacity: 0; }
        }
        @keyframes headlightBeamIntro {
          0%,100% { opacity: 0; }
          20%,70% { opacity: 1; }
        }
        @keyframes dustParticle {
          0%   { transform: translateY(0) scale(1);    opacity: 0.5; }
          100% { transform: translateY(-28px) scale(2.5); opacity: 0; }
        }
        @keyframes speedLineIntro {
          0%   { transform: translateX(120%);  opacity: 0; }
          30%  { opacity: 0.8; }
          100% { transform: translateX(-120%); opacity: 0; }
        }
        @keyframes roadFlash {
          0%,100% { opacity: 0; }
          20%,80% { opacity: 1; }
        }
        @keyframes groundMove {
          0%   { background-position: 0 0; }
          100% { background-position: -80px 0; }
        }
        @keyframes engineRevIntro {
          0%   { opacity: 0; }
          15%  { opacity: 1; }
          80%  { opacity: 1; }
          100% { opacity: 0; }
        }
        @keyframes textRevealIntro {
          from { opacity: 0; letter-spacing: 8px; }
          to   { opacity: 1; }
        }
        @keyframes statusBar {
          from { width: 0; }
          to   { width: 100%; }
        }
        @keyframes fadeInEl {
          from { opacity: 0; }
          to   { opacity: 1; }
        }
        @keyframes introFadeOut {
          0%,80% { opacity: 1; transform: scale(1); }
          95%    { opacity: 0; transform: scale(1.04); }
          100%   { opacity: 0; pointer-events: none; }
        }
      `}</style>
    </div>
  );
};

export default Intro;