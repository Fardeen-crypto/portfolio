// ============================================================
// Skills.jsx — "Tech Specs" Section
// Cyberpunk themed skills section
// Like a car spec sheet — showing all your technologies
// Fully responsive — mobile, tablet, desktop
// ============================================================

import { useEffect, useRef } from "react";

const skills = {
  Frontend: [
    { name: "React.js", level: 88, tag: "PRIMARY" },
    { name: "JavaScript", level: 85, tag: "PRIMARY" },
    { name: "Tailwind CSS", level: 82, tag: "PRIMARY" },
    { name: "HTML5", level: 95, tag: "CORE" },
    { name: "CSS3", level: 90, tag: "CORE" },
  ],
  Backend: [
    { name: "Node.js", level: 65, tag: "LEARNING" },
    { name: "Express.js", level: 60, tag: "LEARNING" },
    { name: "MySQL", level: 62, tag: "LEARNING" },
    { name: "REST APIs", level: 70, tag: "ACTIVE" },
  ],
  Tools: [
    { name: "Git & GitHub", level: 75, tag: "ACTIVE" },
    { name: "VS Code", level: 95, tag: "CORE" },
    { name: "Vite", level: 80, tag: "ACTIVE" },
    { name: "Postman", level: 65, tag: "ACTIVE" },
  ],
};

const tagColors = {
  PRIMARY: { bg: "rgba(240,165,0,0.12)", color: "#f0a500" },
  CORE: { bg: "rgba(255,255,255,0.06)", color: "#888" },
  ACTIVE: { bg: "rgba(100,200,100,0.1)", color: "#4caf50" },
  LEARNING: { bg: "rgba(100,150,255,0.1)", color: "#6699ff" },
};

const Skills = () => {
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            // Animate skill bars when they become visible
            const bars = entry.target.querySelectorAll(".skill-progress-bar");
            bars.forEach((bar) => {
              const target = bar.getAttribute("data-width");
              bar.style.width = target;
            });
          }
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
      id="skills"
      ref={sectionRef}
      style={{
        position: "relative",
        width: "100%",
        background: "#020202",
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
            "radial-gradient(ellipse at 50% 50%, rgba(240,165,0,0.03) 0%, transparent 70%)",
        }}
      />

      {/* Section header */}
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
            TECH SPECS
          </h2>
          <span
            style={{
              fontSize: "clamp(10px,1.3vw,10px)",
              color: "#f0a500",
              letterSpacing: "3px",
            }}
          >
            Skills & Technologies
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

      {/* Legend */}
      <div
        className="animate-on-scroll"
        style={{
          display: "flex",
          gap: "clamp(10px,2vw,20px)",
          flexWrap: "wrap",
          justifyContent: "center",
          marginBottom: "clamp(20px,4vw,40px)",
          opacity: 0,
          transform: "translateY(10px)",
          transition: "opacity 0.6s ease 0.1s, transform 0.6s ease 0.1s",
        }}
      >
        {Object.entries(tagColors).map(([tag, style]) => (
          <div
            key={tag}
            style={{ display: "flex", alignItems: "center", gap: "6px" }}
          >
            <div
              style={{
                width: "6px",
                height: "6px",
                borderRadius: "50%",
                background: style.color,
              }}
            />
            <span
              style={{
                fontSize: "clamp(9px,1.2vw,9px)",
                color: style.color,
                letterSpacing: "2px",
              }}
            >
              {tag}
            </span>
          </div>
        ))}
      </div>

      {/* Skills grid — 3 columns on desktop, 1 on mobile */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns:
            "repeat(auto-fit, minmax(min(100%, 280px), 1fr))",
          gap: "clamp(12px,2vw,20px)",
        }}
      >
        {Object.entries(skills).map(([category, items], catIndex) => (
          <div
            key={category}
            className="animate-on-scroll"
            style={{
              opacity: 0,
              transform: "translateY(30px)",
              transition: `opacity 0.7s ease ${catIndex * 0.15}s, transform 0.7s ease ${catIndex * 0.15}s`,
            }}
          >
            {/* Category card */}
            <div
              style={{
                border: "1px solid rgba(240,165,0,0.12)",
                background: "rgba(240,165,0,0.02)",
                padding: "clamp(14px,2.5vw,24px)",
                position: "relative",
                height: "100%",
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

              {/* Category header */}
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "10px",
                  marginBottom: "20px",
                }}
              >
                <div
                  style={{
                    width: "3px",
                    height: "20px",
                    background: "#f0a500",
                  }}
                />
                <span
                  style={{
                    fontSize: "clamp(9px,1.6vw,11px)",
                    color: "#f0a500",
                    letterSpacing: "4px",
                    fontWeight: 700,
                  }}
                >
                  {category.toUpperCase()}
                </span>
                <div
                  style={{
                    flex: 1,
                    height: "1px",
                    background: "rgba(240,165,0,0.15)",
                  }}
                />
              </div>

              {/* Skill items */}
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: "clamp(12px,2vw,16px)",
                }}
              >
                {items.map((skill, skillIndex) => {
                  const tagStyle = tagColors[skill.tag];
                  return (
                    <div key={skill.name}>
                      {/* Skill name row */}
                      <div
                        style={{
                          display: "flex",
                          justifyContent: "space-between",
                          alignItems: "center",
                          marginBottom: "6px",
                        }}
                      >
                        <div
                          style={{
                            display: "flex",
                            alignItems: "center",
                            gap: "8px",
                          }}
                        >
                          <span
                            style={{
                              fontSize: "clamp(9px,1.6vw,11px)",
                              color: "#ccc",
                              letterSpacing: "1px",
                            }}
                          >
                            {skill.name}
                          </span>
                          {/* Tag badge */}
                          <span
                            style={{
                              fontSize: "clamp(5px,1vw,7px)",
                              background: tagStyle.bg,
                              color: tagStyle.color,
                              padding: "2px 6px",
                              letterSpacing: "1px",
                              border: `1px solid ${tagStyle.color}33`,
                              flexShrink: 0,
                            }}
                          >
                            {skill.tag}
                          </span>
                        </div>
                        <span
                          style={{
                            fontSize: "clamp(9px,1.5vw,11px)",
                            color: "#f0a500",
                            fontWeight: 700,
                            flexShrink: 0,
                          }}
                        >
                          {skill.level}%
                        </span>
                      </div>

                      {/* Progress bar track */}
                      <div
                        style={{
                          height: "3px",
                          background: "#0d0d0d",
                          position: "relative",
                          overflow: "hidden",
                        }}
                      >
                        {/* Animated fill bar */}
                        <div
                          className="skill-progress-bar"
                          data-width={`${skill.level}%`}
                          style={{
                            height: "100%",
                            width: "0%",
                            background: `linear-gradient(90deg, #f0a500, #ff6b00)`,
                            transition: `width 1.2s ease ${skillIndex * 0.1}s`,
                            position: "relative",
                          }}
                        >
                          {/* Glowing tip */}
                          <div
                            style={{
                              position: "absolute",
                              right: 0,
                              top: "-2px",
                              width: "6px",
                              height: "7px",
                              background: "#fff",
                              opacity: 0.8,
                              filter: "blur(2px)",
                            }}
                          />
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Bottom tech stack icons row */}
      <div
        className="animate-on-scroll"
        style={{
          marginTop: "clamp(24px,4vw,40px)",
          padding: "clamp(12px,2vw,20px)",
          border: "1px solid #F0A500",
          background: "rgba(240,165,0,0.01)",
          opacity: 0,
          transform: "translateY(20px)",
          transition: "opacity 0.7s ease 0.4s, transform 0.7s ease 0.4s",
        }}
      >
        <p
          style={{
            fontSize: "clamp(9px,1.2vw,9px)",
            color: "white",
            letterSpacing: "3px",
            textAlign: "center",
            marginBottom: "16px",
          }}
        >
          FULL TECH STACK
        </p>
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "center",
            gap: "clamp(8px,1.5vw,12px)",
          }}
        >
          {[
            "React.js",
            "Node.js",
            "JavaScript",
            "Tailwind CSS",
            "HTML5",
            "CSS3",
            "Express.js",
            "MySQL",
            "Git",
            "GitHub",
            "VS Code",
            "Vite",
            "REST APIs",
            "Postman",
          ].map((tech) => (
            <span
              key={tech}
              style={{
                fontSize: "clamp(7px,1.3vw,9px)",
                color: "white",
                border: "1px solid #F0A500",
                padding: "4px 10px",
                letterSpacing: "1px",
                transition: "all 0.3s",
                cursor: "default",
              }}
              onMouseOver={(e) => {
                e.target.style.color = "#f0a500";
                e.target.style.borderColor = "rgba(240,165,0,0.4)";
              }}
              onMouseOut={(e) => {
                e.target.style.color = "white";
                e.target.style.borderColor = "#F0A500";
              }}
            >
              {tech}
            </span>
          ))}
        </div>
      </div>

      <style>{`
        .animate-on-scroll.visible {
          opacity: 1 !important;
          transform: none !important;
        }
      `}</style>
    </section>
  );
};

export default Skills;
