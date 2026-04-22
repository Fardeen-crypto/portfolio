// ============================================================
// Projects.jsx — "Garage" Section
// Shows your 3 projects as cyberpunk car cards
// ============================================================

import { useEffect, useRef } from "react";

const projects = [
  {
    id: "01",
    name: "Carvonix Clone",
    tag: "FULL STACK",
    desc: "A full clone of the Carvonix car products website. Features real backend API integration, user authentication, protected routing, and Redux state management.",
    tech: ["React.js", "Tailwind CSS", "Redux", "REST API", "React Router"],
    live: "https://carvonix-clone.vercel.app",
    github: "https://github.com/Fardeen-crypto/carvonix-clone",
    status: "DEPLOYED",
    featured: true,
  },
  {
    id: "02",
    name: "Chat Application",
    tag: "FRONTEND",
    desc: "A two-user real-time chat application built with React.js and Tailwind CSS. Features a clean messaging interface with responsive layout.",
    tech: ["React.js", "Tailwind CSS", "React Router"],
    live: "https://chat-app-omega-three-97.vercel.app",
    github: "https://github.com/Fardeen-crypto/chat-app",
    status: "DEPLOYED",
    featured: false,
  },
  {
    id: "03",
    name: "TheWebiestorm Clone",
    tag: "FRONTEND",
    desc: "A pixel-perfect clone of TheWebiestorm software house website built during my internship. Focused on responsive design and component architecture.",
    tech: ["React.js", "Tailwind CSS"],
    live: "https://tws-clone-phi.vercel.app",
    github: "https://github.com/Fardeen-crypto/thewebiestorm-clone",
    status: "DEPLOYED",
    featured: false,
  },
];

const Projects = () => {
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add("visible");
        });
      },
      { threshold: 0.1 },
    );
    const els = sectionRef.current.querySelectorAll(".animate-on-scroll");
    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="projects"
      ref={sectionRef}
      style={{
        position: "relative",
        width: "100%",
        background: "#030303",
        padding: "clamp(40px,8vw,80px) clamp(16px,4vw,32px)",
        fontFamily: "monospace",
        overflow: "hidden",
      }}
    >
      {/* Background */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          pointerEvents: "none",
          background:
            "repeating-linear-gradient(0deg,transparent,transparent 2px,rgba(0,0,0,0.08) 2px,rgba(0,0,0,0.08) 4px)",
        }}
      />
      <div
        style={{
          position: "absolute",
          inset: 0,
          pointerEvents: "none",
          background:
            "radial-gradient(ellipse at 50% 50%,rgba(240,165,0,0.03) 0%,transparent 70%)",
        }}
      />

      {/* Header */}
      <div
        className="animate-on-scroll"
        style={{
          display: "flex",
          alignItems: "center",
          gap: "16px",
          marginBottom: "clamp(24px,4vw,48px)",
          opacity: 0,
          transform: "translateY(20px)",
          transition: "opacity 0.7s ease, transform 0.7s ease",
        }}
      >
        <div
          style={{
            flex: 1,
            height: "1px",
            background:
              "linear-gradient(90deg,transparent,rgba(240,165,0,0.3))",
          }}
        />
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: "4px",
            flexShrink: 0,
          }}
        >
          <h2
            style={{
              fontSize: "clamp(16px,4vw,28px)",
              fontWeight: 900,
              color: "#fff",
              letterSpacing: "clamp(3px,1vw,8px)",
              margin: 0,
            }}
          >
            THE GARAGE
          </h2>
          <span
            style={{
              fontSize: "clamp(10px,1.3vw,10px)",
              color: "#f0a500",
              letterSpacing: "3px",
            }}
          >
            Projects
          </span>
        </div>
        <div
          style={{
            flex: 1,
            height: "1px",
            background:
              "linear-gradient(270deg,transparent,rgba(240,165,0,0.3))",
          }}
        />
      </div>

      {/* Project cards */}
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "clamp(16px,3vw,24px)",
        }}
      >
        {projects.map((project, i) => (
          <div
            key={project.id}
            className="animate-on-scroll"
            style={{
              opacity: 0,
              transform: i % 2 === 0 ? "translateX(-30px)" : "translateX(30px)",
              transition: `opacity 0.8s ease ${i * 0.15}s, transform 0.8s ease ${i * 0.15}s`,
            }}
          >
            <div
              style={{
                border: `1px solid ${project.featured ? "rgba(240,165,0,0.35)" : "rgba(240,165,0,0.1)"}`,
                background: project.featured
                  ? "rgba(240,165,0,0.03)"
                  : "rgba(240,165,0,0.01)",
                padding: "clamp(16px,3vw,28px)",
                position: "relative",
                display: "flex",
                flexDirection: "column",
                gap: "16px",
              }}
            >
              {/* Corner accents */}
              <div
                style={{
                  position: "absolute",
                  top: 0,
                  left: "16px",
                  width: "40px",
                  height: "2px",
                  background: "#f0a500",
                }}
              />
              <div
                style={{
                  position: "absolute",
                  bottom: 0,
                  right: "16px",
                  width: "40px",
                  height: "2px",
                  background: "#f0a500",
                }}
              />
              <div
                style={{
                  position: "absolute",
                  top: "8px",
                  right: "8px",
                  width: "7px",
                  height: "7px",
                  borderTop: "1px solid #f0a500",
                  borderRight: "1px solid #f0a500",
                }}
              />
              <div
                style={{
                  position: "absolute",
                  bottom: "8px",
                  left: "8px",
                  width: "7px",
                  height: "7px",
                  borderBottom: "1px solid #f0a500",
                  borderLeft: "1px solid #f0a500",
                }}
              />

              {/* Top row */}
              <div
                style={{
                  display: "flex",
                  alignItems: "flex-start",
                  justifyContent: "space-between",
                  flexWrap: "wrap",
                  gap: "10px",
                }}
              >
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "12px",
                    flexWrap: "wrap",
                  }}
                >
                  <span
                    style={{
                      fontSize: "clamp(10px,2vw,14px)",
                      color: "rgba(240,165,0,0.3)",
                      fontWeight: 900,
                    }}
                  >
                    {project.id}
                  </span>
                  <h3
                    style={{
                      fontSize: "clamp(14px,2.5vw,20px)",
                      fontWeight: 900,
                      color: "#fff",
                      letterSpacing: "2px",
                      margin: 0,
                    }}
                  >
                    {project.name}
                  </h3>
                  <span
                    style={{
                      fontSize: "clamp(6px,1vw,8px)",
                      background: "rgba(240,165,0,0.1)",
                      color: "#f0a500",
                      border: "1px solid rgba(240,165,0,0.3)",
                      padding: "2px 8px",
                      letterSpacing: "2px",
                    }}
                  >
                    {project.tag}
                  </span>
                  {project.featured && (
                    <span
                      style={{
                        fontSize: "clamp(6px,1vw,8px)",
                        background: "rgba(240,165,0,0.15)",
                        color: "#f0a500",
                        border: "1px solid #f0a500",
                        padding: "2px 8px",
                        letterSpacing: "2px",
                      }}
                    >
                      FEATURED
                    </span>
                  )}
                </div>
                <span
                  style={{
                    fontSize: "clamp(6px,1vw,8px)",
                    color: "#4caf50",
                    letterSpacing: "2px",
                    display: "flex",
                    alignItems: "center",
                    gap: "5px",
                  }}
                >
                  <span
                    style={{
                      width: "5px",
                      height: "5px",
                      borderRadius: "50%",
                      background: "#4caf50",
                      display: "inline-block",
                      animation: "dotBlink 1.5s infinite",
                    }}
                  />
                  {project.status}
                </span>
              </div>

              {/* Description */}
              <p
                style={{
                  fontSize: "clamp(11px,1.8vw,13px)",
                  color: "white",
                  lineHeight: 1.8,
                  letterSpacing: "0.5px",
                  fontFamily: "sans-serif",
                  margin: 0,
                }}
              >
                {project.desc}
              </p>

              {/* Tech stack */}
              <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
                {project.tech.map((t) => (
                  <span
                    key={t}
                    style={{
                      fontSize: "clamp(7px,1.2vw,9px)",
                      color: "white",
                      border: "1px solid white",
                      padding: "3px 10px",
                      letterSpacing: "1px",
                    }}
                  >
                    {t}
                  </span>
                ))}
              </div>

              {/* Buttons */}
              <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
                <a
                  href={project.live}
                  target="_blank"
                  rel="noreferrer"
                  style={{
                    padding: "clamp(7px,1.5vw,10px) clamp(14px,2.5vw,22px)",
                    background: "#f0a500",
                    color: "#000",
                    fontSize: "clamp(7px,1.3vw,9px)",
                    fontWeight: 700,
                    letterSpacing: "2px",
                    textDecoration: "none",
                    textTransform: "uppercase",
                    transition: "background 0.3s",
                    fontFamily: "monospace",
                  }}
                  onMouseOver={(e) => (e.target.style.background = "#ff6b00")}
                  onMouseOut={(e) => (e.target.style.background = "#f0a500")}
                >
                  [ LIVE DEMO ] ↗
                </a>
                <a
                  href={project.github}
                  target="_blank"
                  rel="noreferrer"
                  style={{
                    padding: "clamp(7px,1.5vw,10px) clamp(14px,2.5vw,22px)",
                    background: "transparent",
                    color: "white",
                    fontSize: "clamp(7px,1.3vw,9px)",
                    letterSpacing: "2px",
                    textDecoration: "none",
                    textTransform: "uppercase",
                    border: "1px solid white",
                    transition: "all 0.3s",
                    fontFamily: "monospace",
                  }}
                  onMouseOver={(e) => {
                    e.target.style.borderColor = "#f0a500";
                    e.target.style.color = "#f0a500";
                  }}
                  onMouseOut={(e) => {
                    e.target.style.borderColor = "white";
                    e.target.style.color = "white";
                  }}
                >
                  [ GITHUB ] ↗
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>

      <style>{`
        .animate-on-scroll.visible { opacity: 1 !important; transform: none !important; }
        @keyframes dotBlink { 0%,100%{opacity:1} 50%{opacity:0.3} }
      `}</style>
    </section>
  );
};

export default Projects;
