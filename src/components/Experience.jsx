// ============================================================
// Experience.jsx — "Track Record" Section
// Timeline of internship and education
// ============================================================

import { useEffect, useRef } from "react";

const Experience = () => {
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
      id="experience"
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
            TRACK RECORD
          </h2>
          <span
            style={{
              fontSize: "clamp(10px,1.3vw,10px)",
              color: "#f0a500",
              letterSpacing: "3px",
            }}
          >
            Experience & Education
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

      {/* Timeline */}
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "0",
          position: "relative",
          maxWidth: "900px",
          margin: "0 auto",
        }}
      >
        {/* Vertical timeline line */}
        <div
          style={{
            position: "absolute",
            left: "clamp(16px,3vw,24px)",
            top: 0,
            bottom: 0,
            width: "1px",
            background:
              "linear-gradient(to bottom,#f0a500,rgba(240,165,0,0.2),transparent)",
          }}
        />

        {[
          {
            type: "EXPERIENCE",
            role: "Frontend Developer Intern",
            company: "TheWebiestorm",
            period: "Nov 2024 — Feb 2025",
            duration: "4 Months",
            location: "Lahore, Pakistan · On-site",
            color: "#f0a500",
            points: [
              "Built a complete frontend web application independently using React.js and Tailwind CSS",
              "Developed reusable UI components and responsive layouts",
              "Introduced to backend development — built CRUD APIs with Node.js and MySQL",
              "Worked on real-world client projects from development to final delivery",
            ],
            tags: [
              "React.js",
              "Tailwind CSS",
              "Node.js",
              "MySQL",
              "JavaScript",
            ],
          },
          {
            type: "EDUCATION",
            role: "Bachelor of Science in Computer Science",
            company: "University of the Punjab",
            period: "2021 — 2025 (Expected)",
            duration: "4 Years",
            location: "Lahore, Pakistan",
            color: "#6699ff",
            points: [
              "Final year student with strong foundation in software engineering",
              "Coursework: Data Structures, Databases, Software Engineering, Web Development",
              "Completed internship during 7th semester at a software house",
              "Building full-stack portfolio projects while completing final year",
            ],
            tags: [
              "Computer Science",
              "Software Engineering",
              "Databases",
              "Web Dev",
            ],
          },
        ].map((item, i) => (
          <div
            key={item.role}
            className="animate-on-scroll"
            style={{
              display: "flex",
              gap: "clamp(16px,3vw,32px)",
              paddingBottom: "clamp(24px,4vw,40px)",
              paddingLeft: "clamp(4px,1vw,8px)",
              opacity: 0,
              transform: "translateX(-20px)",
              transition: `opacity 0.8s ease ${i * 0.2}s, transform 0.8s ease ${i * 0.2}s`,
            }}
          >
            {/* Timeline dot */}
            <div
              style={{
                flexShrink: 0,
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                paddingTop: "4px",
              }}
            >
              <div
                style={{
                  width: "clamp(10px,2vw,14px)",
                  height: "clamp(10px,2vw,14px)",
                  borderRadius: "50%",
                  background: item.color,
                  border: `2px solid ${item.color}`,
                  boxShadow: `0 0 12px ${item.color}`,
                  flexShrink: 0,
                  zIndex: 1,
                }}
              />
            </div>

            {/* Content card */}
            <div
              style={{
                flex: 1,
                minWidth: 0,
                border: "1px solid rgba(240,165,0,0.1)",
                background: "rgba(240,165,0,0.02)",
                padding: "clamp(14px,2.5vw,24px)",
                position: "relative",
              }}
            >
              {/* Corner accents */}
              <div
                style={{
                  position: "absolute",
                  top: 0,
                  left: "16px",
                  width: "36px",
                  height: "2px",
                  background: item.color,
                }}
              />
              <div
                style={{
                  position: "absolute",
                  bottom: "8px",
                  right: "8px",
                  width: "7px",
                  height: "7px",
                  borderBottom: `1px solid ${item.color}`,
                  borderRight: `1px solid ${item.color}`,
                }}
              />

              {/* Type badge */}
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "10px",
                  marginBottom: "10px",
                  flexWrap: "wrap",
                }}
              >
                <span
                  style={{
                    fontSize: "clamp(6px,1vw,8px)",
                    color: item.color,
                    background: `${item.color}15`,
                    border: `1px solid ${item.color}44`,
                    padding: "2px 8px",
                    letterSpacing: "2px",
                  }}
                >
                  {item.type}
                </span>
                <span
                  style={{
                    fontSize: "clamp(6px,1vw,8px)",
                    color: "white",
                    letterSpacing: "2px",
                  }}
                >
                  {item.period}
                </span>
                <span
                  style={{
                    fontSize: "clamp(6px,1vw,8px)",
                    color: "white",
                    letterSpacing: "2px",
                  }}
                >
                  · {item.duration}
                </span>
              </div>

              {/* Role + Company */}
              <h3
                style={{
                  fontSize: "clamp(13px,2.2vw,18px)",
                  fontWeight: 900,
                  color: "#fff",
                  letterSpacing: "1px",
                  margin: "0 0 4px",
                }}
              >
                {item.role}
              </h3>
              <p
                style={{
                  fontSize: "clamp(10px,1.8vw,13px)",
                  color: item.color,
                  letterSpacing: "2px",
                  margin: "0 0 4px",
                }}
              >
                {item.company}
              </p>
              <p
                style={{
                  fontSize: "clamp(8px,1.4vw,10px)",
                  color: "white",
                  letterSpacing: "1px",
                  margin: "0 0 14px",
                }}
              >
                {item.location}
              </p>

              {/* Points */}
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: "8px",
                  marginBottom: "14px",
                }}
              >
                {item.points.map((point, j) => (
                  <div
                    key={j}
                    style={{
                      display: "flex",
                      gap: "10px",
                      alignItems: "flex-start",
                    }}
                  >
                    <span
                      style={{
                        color: item.color,
                        fontSize: "10px",
                        marginTop: "3px",
                        flexShrink: 0,
                      }}
                    >
                      ▸
                    </span>
                    <span
                      style={{
                        fontSize: "clamp(10px,1.7vw,12px)",
                        color: "white",
                        lineHeight: 1.7,
                        fontFamily: "sans-serif",
                      }}
                    >
                      {point}
                    </span>
                  </div>
                ))}
              </div>

              {/* Tags */}
              <div style={{ display: "flex", flexWrap: "wrap", gap: "6px" }}>
                {item.tags.map((tag) => (
                  <span
                    key={tag}
                    style={{
                      fontSize: "clamp(6px,1vw,8px)",
                      color: "white",
                      border: "1px solid #f0a500 ",
                      padding: "2px 8px",
                      letterSpacing: "1px",
                    }}
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>

      <style>{`
        .animate-on-scroll.visible { opacity: 1 !important; transform: none !important; }
      `}</style>
    </section>
  );
};

export default Experience;
