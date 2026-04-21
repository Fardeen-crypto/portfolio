// ============================================================
// Hero.jsx — Fully Responsive Cyberpunk Scanner Hero
// Mobile: stacked layout (photo top, info bottom)
// Tablet: stacked layout with wider content
// Desktop: side by side (info left, photo right)
// ============================================================

import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { gsap } from "gsap";
import myPhoto from "../assets/photo.jpeg";

const navVariants = {
    initial: { opacity: 0, y: -20 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6, delay: 0.2 },
};

const badgeVariants = {
    initial: { opacity: 0, y: -10 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.5, delay: 0.4 },
};

const leftVariants = {
    initial: { opacity: 0, x: -30 },
    animate: { opacity: 1, x: 0 },
    transition: { duration: 0.7, delay: 0.6 },
};

const rightVariants = {
    initial: { opacity: 0, x: 30 },
    animate: { opacity: 1, x: 0 },
    transition: { duration: 0.7, delay: 0.8 },
};

const footerVariants = {
    initial: { opacity: 0 },
    animate: { opacity: 1 },
    transition: { duration: 0.5, delay: 1.8 },
};

const Hero = () => {
    const nameRef = useRef(null);
    const heroRef = useRef(null);

    useEffect(() => {
        // GSAP name reveal (FIXED)
        const names = nameRef.current.children;

        gsap.fromTo(names,
            { opacity: 0, y: 20 },
            {
                opacity: 1,
                y: 0,
                duration: 1,
                stagger: 0.2,
                delay: 1,
                ease: "power3.out"
            }
        );

        // GSAP speed lines
        const lines = heroRef.current.querySelectorAll(".speed-line");
        lines.forEach((line, i) => {
            gsap.fromTo(line,
                { x: "-110%", opacity: 0 },
                { x: "210%", opacity: 0.6, duration: 2.8 + i * 0.7, delay: i * 0.5, repeat: -1, ease: "none" }
            );
        });

        // GSAP skill bars
        const bars = heroRef.current.querySelectorAll(".skill-bar");
        bars.forEach((bar, i) => {
            gsap.fromTo(bar,
                { width: "0%" },
                { width: bar.getAttribute("data-width"), duration: 1.5, delay: 2.0 + i * 0.2, ease: "power2.out" }
            );
        });
    }, []);

    return (
        <section ref={heroRef} className="hero-section">

            {/* BACKGROUND */}
            <div className="hero-bg">
                <div className="hero-radial" />
                <div className="hero-scanlines" />
                <div className="hero-scan-bar" />
                <div className="hero-vline-left" />
                <div className="hero-vline-right" />
                {[12, 38, 65, 88].map((top, i) => (
                    <div key={i} className="speed-line hero-speed-line"
                        style={{ top: `${top}%`, opacity: 0.4 - i * 0.06 }} />
                ))}
            </div>

            {/* NAVBAR */}
            <motion.nav className="hero-nav"
                initial={navVariants.initial} animate={navVariants.animate} transition={navVariants.transition}>
                <div className="hero-logo">
                    <div className="hero-logo-dot" />
                    <span className="hero-logo-text">MF.DEV</span>
                    <span className="hero-logo-version">v2.0.25</span>
                </div>
                <div className="hero-nav-links">
                    {["About", "Work", "Hire Me"].map((item, i) => (
                        <span key={item} className={`hero-nav-item ${i === 2 ? "hero-nav-active" : ""}`}>
                            {item}
                        </span>
                    ))}
                </div>
            </motion.nav>

            {/* STATUS BADGE */}
            <motion.div className="hero-badge-wrap"
                initial={badgeVariants.initial} animate={badgeVariants.animate} transition={badgeVariants.transition}>
                <div className="hero-badge">
                    <div className="hero-badge-dot" />
                    <span className="hero-badge-text">SYSTEM ONLINE — PORTFOLIO LOADED</span>
                </div>
            </motion.div>

            {/* MAIN CONTENT */}
            <div className="hero-content">

                {/* RIGHT SIDE — Photo (shown on top in mobile) */}
                <motion.div className="hero-right"
                    initial={rightVariants.initial} animate={rightVariants.animate} transition={rightVariants.transition}>

                    {/* Photo frame */}
                    <div className="hero-photo-wrap">
                        <div className="hero-photo-outer" />
                        <div className="hero-photo-inner">
                            <img src={myPhoto} alt="Muhammad Fardeen" className="hero-photo-img" />
                            <div className="hero-photo-scan" />
                        </div>
                        <div className="hero-corner hero-corner-tr" />
                        <div className="hero-corner hero-corner-bl" />
                    </div>

                    {/* Skill scanner */}
                    <div className="hero-skills">
                        <p className="hero-skills-title">SYSTEM SCAN</p>
                        {[
                            { label: "REACT.JS", width: "88%" },
                            { label: "NODE.JS", width: "65%" },
                            { label: "TAILWIND", width: "80%" },
                            { label: "JAVASCRIPT", width: "85%" },
                        ].map((skill) => (
                            <div key={skill.label} className="hero-skill-row">
                                <span className="hero-skill-label">{skill.label}</span>
                                <div className="hero-skill-track">
                                    <div className="skill-bar hero-skill-fill" data-width={skill.width} style={{ width: "0%" }} />
                                </div>
                            </div>
                        ))}
                    </div>
                </motion.div>

                {/* LEFT SIDE — Info card */}
                <motion.div className="hero-left"
                    initial={leftVariants.initial} animate={leftVariants.animate} transition={leftVariants.transition}>
                    <div className="hero-card">

                        {/* Corner accents */}
                        <div className="hero-card-top-line" />
                        <div className="hero-card-bottom-line" />
                        <div className="hero-card-corner hero-card-tr" />
                        <div className="hero-card-corner hero-card-bl" />

                        <p className="hero-identifying">
                            IDENTIFYING DRIVER
                            <span className="hero-dots"> ···</span>
                        </p>

                        <p className="hero-role">FRONTEND_DEV · REACT.JS · NODE.JS</p>

                        {/* NAME */}
                        <div ref={nameRef}>
                            <h1 className="hero-name-white">MUHAMMAD</h1>
                            <h1 className="hero-name-gold">FARDEEN</h1>
                        </div>

                        {/* Status */}
                        <div className="hero-status">
                            ROLE: FRONTEND_DEVELOPER<br />
                            STATUS: <span className="hero-available">AVAILABLE</span><br />
                            LOC: LAHORE_PK
                        </div>

                        {/* Progress bar */}
                        <div className="hero-progress-track">
                            <div className="hero-progress-fill" />
                        </div>

                        {/* Stats */}
                        <div className="hero-stats">
                            {[
                                { value: "3+", label: "PROJECTS" },
                                { value: "4mo", label: "EXPERIENCE" },
                                { value: "5+", label: "SKILLS" },
                            ].map((stat) => (
                                <div key={stat.label} className="hero-stat">
                                    <div className="hero-stat-value">{stat.value}</div>
                                    <div className="hero-stat-label">{stat.label}</div>
                                </div>
                            ))}
                        </div>

                        {/* Buttons */}
                        <div className="hero-buttons">
                            <button className="hero-btn-primary">[ VIEW PROJECTS ]</button>
                            <button className="hero-btn-secondary">[ CONTACT ]</button>
                        </div>

                    </div>
                </motion.div>

            </div>

            {/* FOOTER */}
            <motion.div className="hero-footer"
                initial={footerVariants.initial} animate={footerVariants.animate} transition={footerVariants.transition}>
                <div className="hero-footer-left">
                    <div className="hero-footer-dot" />
                    <span className="hero-footer-text">SYS.ACTIVE</span>
                    <span className="hero-footer-text">CPU: 100%</span>
                    <span className="hero-footer-text">MEM: FULL</span>
                </div>
                <span className="hero-footer-text">SCROLL_TO_EXPLORE ↓</span>
            </motion.div>

            <style>{`

        /* ====================================================
           BASE SECTION
        ==================================================== */
        .hero-section {
          position: relative;
          width: 100%;
          min-height: 100vh;
          background: #020202;
          overflow: hidden;
          display: flex;
          flex-direction: column;
          font-family: monospace;
        }

        /* ====================================================
           BACKGROUND
        ==================================================== */
        .hero-bg {
          position: absolute;
          inset: 0;
          pointer-events: none;
          overflow: hidden;
        }
        .hero-radial {
          position: absolute;
          inset: 0;
          background: radial-gradient(ellipse at 50% 50%, rgba(240,165,0,0.05) 0%, transparent 65%);
        }
        .hero-scanlines {
          position: absolute;
          inset: 0;
          background: repeating-linear-gradient(0deg,transparent,transparent 2px,rgba(0,0,0,0.12) 2px,rgba(0,0,0,0.12) 4px);
        }
        .hero-scan-bar {
          position: absolute;
          left: 0; right: 0;
          height: 2px;
          top: 0;
          background: linear-gradient(90deg,transparent,rgba(240,165,0,0.3),transparent);
          animation: scanBar 5s linear infinite;
        }
        .hero-vline-left {
          position: absolute;
          top: 0; bottom: 0;
          left: 8%;
          width: 1px;
          background: linear-gradient(to bottom,transparent,rgba(240,165,0,0.05),transparent);
        }
        .hero-vline-right {
          position: absolute;
          top: 0; bottom: 0;
          right: 8%;
          width: 1px;
          background: linear-gradient(to bottom,transparent,rgba(240,165,0,0.05),transparent);
        }
        .hero-speed-line {
          position: absolute;
          left: 0; right: 0;
          height: 1px;
          background: linear-gradient(90deg,transparent,rgba(240,165,0,0.5),transparent);
        }

        /* ====================================================
           NAVBAR
        ==================================================== */
        .hero-nav {
          position: relative;
          z-index: 10;
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 14px clamp(16px, 4vw, 32px);
          border-bottom: 1px solid #0d0d0d;
          flex-wrap: wrap;
          gap: 10px;
        }
        .hero-logo {
          display: flex;
          align-items: center;
          gap: 10px;
        }
        .hero-logo-dot {
          width: 8px; height: 8px;
          border-radius: 50%;
          background: #f0a500;
          animation: dotBlink 1s infinite;
        }
        .hero-logo-text {
          color: #f0a500;
          font-size: clamp(12px, 3vw, 15px);
          letter-spacing: 4px;
          font-weight: 700;
        }
        .hero-logo-version {
          color: white;
          font-size: 9px;
          letter-spacing: 2px;
        }
        .hero-nav-links {
          display: flex;
          gap: clamp(12px, 3vw, 24px);
        }
        .hero-nav-item {
          font-size: clamp(8px, 1.5vw, 10px);
          letter-spacing: 3px;
          text-transform: uppercase;
          cursor: pointer;
          color: white;
          transition: color 0.2s;
        }
        .hero-nav-item:hover { color: #f0a500; }
        .hero-nav-active {
          color: #f0a500 !important;
          border-bottom: 1px solid #f0a500;
          padding-bottom: 1px;
        }

        /* ====================================================
           STATUS BADGE
        ==================================================== */
        .hero-badge-wrap {
          position: relative;
          z-index: 10;
          padding: 10px clamp(16px, 4vw, 32px) 0;
        }
        .hero-badge {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          background: rgba(240,165,0,0.06);
          border: 1px solid rgba(240,165,0,0.18);
          padding: 5px 14px;
        }
        .hero-badge-dot {
          width: 6px; height: 6px;
          border-radius: 50%;
          background: #f0a500;
          flex-shrink: 0;
          animation: dotBlink 0.8s infinite;
        }
        .hero-badge-text {
          font-size: clamp(7px, 1.5vw, 9px);
          color: #f0a500;
          letter-spacing: 3px;
          animation: flicker 3s infinite;
        }

        /* ====================================================
           MAIN CONTENT — RESPONSIVE LAYOUT
           Mobile:  column (photo on top, info below)
           Desktop: row (info left, photo right)
        ==================================================== */
        .hero-content {
          position: relative;
          z-index: 10;
          flex: 1;
          display: flex;
          flex-direction: column-reverse; /* mobile: info on bottom, photo on top */
          align-items: center;
          padding: clamp(12px, 3vw, 24px) clamp(16px, 4vw, 32px);
          gap: clamp(16px, 3vw, 24px);
        }

        /* Desktop: side by side */
        @media (min-width: 768px) {
          .hero-content {
            flex-direction: row; /* info left, photo right */
            align-items: center;
          }
        }

        /* ====================================================
           LEFT — INFO CARD
        ==================================================== */
        .hero-left {
          flex: 1;
          width: 100%;
          min-width: 0;
        }
        .hero-card {
          border: 1px solid rgba(240,165,0,0.1);
          padding: clamp(16px, 3vw, 28px);
          position: relative;
          animation: borderPulse 3s infinite 1s;
        }
        .hero-card-top-line {
          position: absolute;
          top: 0; left: 20px;
          width: 48px; height: 2px;
          background: #f0a500;
        }
        .hero-card-bottom-line {
          position: absolute;
          bottom: 0; right: 20px;
          width: 48px; height: 2px;
          background: #f0a500;
        }
        .hero-card-corner {
          position: absolute;
          width: 12px; height: 12px;
        }
        .hero-card-tr {
          top: 8px; right: 8px;
          border-top: 1px solid #f0a500;
          border-right: 1px solid #f0a500;
          animation: cornerSpin 2s infinite;
        }
        .hero-card-bl {
          bottom: 8px; left: 8px;
          border-bottom: 1px solid #f0a500;
          border-left: 1px solid #f0a500;
          animation: cornerSpin 2s infinite 1s;
        }
        .hero-identifying {
          font-size: clamp(7px, 1.5vw, 9px);
          color: white;
          letter-spacing: 3px;
          margin-bottom: 8px;
        }
        .hero-dots {
          color: #f0a500;
          animation: flicker 1.5s infinite;
        }
        .hero-role {
          font-size: clamp(7px, 1.5vw, 9px);
          color: #f0a500;
          letter-spacing: 3px;
          margin-bottom: 12px;
        }
        .hero-name-white {
  font-size: clamp(24px, 5vw, 48px);
  font-weight: 900;
  color: #ffffff;
  letter-spacing: clamp(1px, 0.5vw, 3px);
  line-height: 1.05;
  animation: glitch1 5s infinite 2s;
  opacity: 1;
  position: relative;
  z-index: 2;
}

.hero-name-gold {
  font-size: clamp(24px, 5vw, 48px);
  font-weight: 900;
  color: #ffcc00;
  letter-spacing: clamp(1px, 0.5vw, 3px);
  line-height: 1.05;
  animation: glitch1 5s infinite 2.1s;
  opacity: 1;
  position: relative;
  z-index: 2;
}
        .hero-status {
          margin-top: 12px;
          font-size: clamp(7px, 1.3vw, 8px);
          color: white;
          letter-spacing: 2px;
          line-height: 2;
          animation: fadeUp 0.6s ease-out 1.4s both;
          opacity: 0;
        }
        .hero-available { color: #f0a500; }
        .hero-progress-track {
          margin-top: 12px;
          height: 2px;
          background: #0d0d0d;
          overflow: hidden;
          animation: fadeInEl 0.4s ease-out 1.6s both;
          opacity: 0;
        }
        .hero-progress-fill {
          height: 100%;
          background: linear-gradient(90deg,#f0a500,#ff6b00);
          animation: statusBar 1.5s ease-out 1.7s both;
          width: 0;
        }
        .hero-stats {
          display: flex;
          gap: clamp(6px, 1.5vw, 10px);
          margin-top: clamp(12px, 2vw, 16px);
          animation: fadeUp 0.6s ease-out 1.8s both;
          opacity: 0;
        }
        .hero-stat {
          flex: 1;
          background: rgba(240,165,0,0.05);
          border: 1px solid rgba(240,165,0,0.12);
          padding: clamp(6px, 1vw, 10px);
          text-align: center;
        }
        .hero-stat-value {
          font-size: clamp(14px, 3vw, 20px);
          font-weight: 900;
          color: #f0a500;
        }
        .hero-stat-label {
          font-size: clamp(6px, 1vw, 8px);
          color: white;
          letter-spacing: 2px;
          margin-top: 4px;
        }
        .hero-buttons {
          display: flex;
          gap: clamp(8px, 1.5vw, 12px);
          margin-top: clamp(12px, 2vw, 16px);
          animation: fadeUp 0.6s ease-out 2.0s both;
          opacity: 0;
          flex-wrap: wrap;
        }
        .hero-btn-primary {
          flex: 1;
          min-width: 120px;
          padding: clamp(8px, 1.5vw, 12px);
          background: #f0a500;
          color: #000;
          font-size: clamp(7px, 1.3vw, 11px);
          font-weight: 700;
          letter-spacing: 3px;
          text-transform: uppercase;
          border: none;
          cursor: pointer;
          font-family: monospace;
          animation: glowPulse 2.5s infinite 2.4s;
          transition: background 0.3s;
        }
        .hero-btn-primary:hover { background: #ff6b00; }
        .hero-btn-secondary {
          flex: 1;
          min-width: 120px;
          padding: clamp(8px, 1.5vw, 12px);
          background: transparent;
          color: white;
          font-size: clamp(7px, 1.3vw, 11px);
          letter-spacing: 3px;
          text-transform: uppercase;
          border: 1px solid white;
          cursor: pointer;
          font-family: monospace;
          transition: all 0.3s;
        }
        .hero-btn-secondary:hover { border-color: #f0a500; color: #f0a500; }

        /* ====================================================
           RIGHT — PHOTO + SKILLS
        ==================================================== */
        .hero-right {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: clamp(10px, 2vw, 16px);
          width: 100%;
          max-width: 220px;
          flex-shrink: 0;
        }
        /* On mobile right takes full width and shows horizontally */
        @media (max-width: 767px) {
          .hero-right {
            max-width: 100%;
            flex-direction: row;
            justify-content: center;
            align-items: flex-start;
          }
        }

        .hero-photo-wrap {
          position: relative;
          width: clamp(120px, 25vw, 176px);
          flex-shrink: 0;
        }
        .hero-photo-wrap::before {
          content: '';
          display: block;
          padding-top: 120%; /* maintains aspect ratio */
        }
        .hero-photo-outer {
          position: absolute;
          inset: -6px;
          border: 1px solid rgba(240,165,0,0.2);
          animation: borderPulse 3s infinite;
        }
        .hero-photo-inner {
          position: absolute;
          inset: 0;
          background: #0a0a0a;
          border: 1px solid rgba(240,165,0,0.25);
          overflow: hidden;
          animation: picGlow 3s ease-in-out infinite 1s;
        }
        .hero-photo-img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          object-position: top;
        }
        .hero-photo-scan {
          position: absolute;
          left: 0; right: 0;
          height: 2px;
          top: 0;
          background: linear-gradient(90deg,transparent,rgba(240,165,0,0.4),transparent);
          animation: scanPic 3s linear infinite;
          pointer-events: none;
        }
        .hero-corner {
          position: absolute;
          width: 8px; height: 8px;
        }
        .hero-corner-tr {
          top: 6px; right: 6px;
          border-top: 1px solid #f0a500;
          border-right: 1px solid #f0a500;
          animation: cornerSpin 2s infinite;
        }
        .hero-corner-bl {
          bottom: 6px; left: 6px;
          border-bottom: 1px solid #f0a500;
          border-left: 1px solid #f0a500;
          animation: cornerSpin 2s infinite 1s;
        }

        .hero-skills {
          background: rgba(240,165,0,0.04);
          border: 1px solid rgba(240,165,0,0.1);
          padding: clamp(8px, 1.5vw, 12px);
          width: clamp(120px, 25vw, 176px);
          flex-shrink: 0;
        }
        .hero-skills-title {
          font-size: clamp(6px, 1.2vw, 8px);
          color: white;
          letter-spacing: 2px;
          margin-bottom: 8px;
        }
        .hero-skill-row {
          display: flex;
          align-items: center;
          gap: 8px;
          margin-bottom: 6px;
        }
        .hero-skill-label {
          font-size: clamp(6px, 1.2vw, 8px);
          color: white;
          letter-spacing: 1px;
          width: clamp(56px, 10vw, 72px);
          flex-shrink: 0;
        }
        .hero-skill-track {
          flex: 1;
          height: 2px;
          background: #0d0d0d;
          overflow: hidden;
        }
        .hero-skill-fill {
          height: 100%;
          background: linear-gradient(90deg,#f0a500,#ff6b00);
        }

        /* ====================================================
           FOOTER
        ==================================================== */
        .hero-footer {
          position: relative;
          z-index: 10;
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 8px clamp(16px, 4vw, 32px);
          border-top: 1px solid #0a0a0a;
          flex-wrap: wrap;
          gap: 6px;
        }
        .hero-footer-left {
          display: flex;
          align-items: center;
          gap: 12px;
        }
        .hero-footer-dot {
          width: 5px; height: 5px;
          border-radius: 50%;
          background: #f0a500;
          animation: dotBlink 1.2s infinite;
        }
        .hero-footer-text {
          font-size: clamp(7px, 1.2vw, 8px);
          color: white;
          letter-spacing: 2px;
        }

        /* ====================================================
           KEYFRAMES
        ==================================================== */
        @keyframes scanBar {
          0%   { top: 0; }
          100% { top: 100%; }
        }
        @keyframes scanPic {
          0%   { top: 0;    opacity: 0.4; }
          100% { top: 100%; opacity: 0;   }
        }
        @keyframes dotBlink {
          0%,100% { opacity: 1; }
          50%     { opacity: 0; }
        }
        @keyframes flicker {
          0%,100% { opacity: 1; }
          48%     { opacity: 0.8; }
          50%     { opacity: 0.5; }
          52%     { opacity: 0.9; }
        }
       @keyframes glitch1 {
  0%, 97%, 100% {
    transform: none;
    opacity: 1;
  }
  98% {
    transform: skewX(-8deg) translateX(6px);
  }
  99% {
    transform: skewX(4deg) translateX(-4px);
  }
}
        @keyframes borderPulse {
          0%,100% { border-color: rgba(240,165,0,0.12); }
          50%     { border-color: rgba(240,165,0,0.45); }
        }
        @keyframes cornerSpin {
          0%,100% { opacity: 0.3; }
          50%     { opacity: 1;   }
        }
        @keyframes picGlow {
          0%,100% { box-shadow: 0 0 20px rgba(240,165,0,0.2); }
          50%     { box-shadow: 0 0 40px rgba(240,165,0,0.4); }
        }
        @keyframes glowPulse {
          0%,100% { box-shadow: 0 0 8px #f0a500, 0 0 16px #f0a500; }
          50%     { box-shadow: 0 0 24px #f0a500, 0 0 48px #ff6b00, 0 0 72px #f0a500; }
        }
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(14px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @keyframes fadeInEl {
          from { opacity: 0; }
          to   { opacity: 1; }
        }
        @keyframes statusBar {
          from { width: 0; }
          to   { width: 100%; }
        }
      `}</style>

        </section>
    );
};

export default Hero;