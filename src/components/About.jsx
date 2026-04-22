// ============================================================
// About.jsx — Driver Profile Section
// Uses Intersection Observer for scroll animations
// No GSAP ScrollTrigger — more reliable
// ============================================================

import { useEffect, useRef } from "react";

const About = () => {
  const sectionRef = useRef(null);

  useEffect(() => {
    // Intersection Observer watches when elements enter the viewport
    // When they do, we add a class that triggers CSS animation
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
          }
        });
      },
      { threshold: 0.1 }, // fires when 10% of element is visible
    );

    // Watch all animated elements inside this section
    const animatedEls =
      sectionRef.current.querySelectorAll(".animate-on-scroll");
    animatedEls.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="about"
      ref={sectionRef}
      style={{
        position: "relative",
        width: "100%",
        background: "#030303",
        padding: "clamp(40px, 8vw, 80px) clamp(16px, 4vw, 32px)",
        fontFamily: "monospace",
        overflow: "hidden",
        display: "block",
      }}
    >
      {/* Background scanlines */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          pointerEvents: "none",
          background:
            "repeating-linear-gradient(0deg,transparent,transparent 2px,rgba(0,0,0,0.08) 2px,rgba(0,0,0,0.08) 4px)",
        }}
      />

      {/* Section header */}
      <div
        className="animate-on-scroll"
        style={{
          display: "flex",
          alignItems: "center",
          gap: "16px",
          marginBottom: "clamp(24px, 4vw, 48px)",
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
              "linear-gradient(90deg, transparent, rgba(240,165,0,0.3))",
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
              color: "#ffffff",
              letterSpacing: "clamp(3px,1vw,8px)",
              margin: 0,
            }}
          >
            DRIVER PROFILE
          </h2>
          <span
            style={{
              fontSize: "clamp(15px,1.3vw,15px)",
              color: "#f0a500",
              letterSpacing: "3px",
            }}
          >
            About me
          </span>
        </div>
        <div
          style={{
            flex: 1,
            height: "1px",
            background:
              "linear-gradient(270deg, transparent, rgba(240,165,0,0.3))",
          }}
        />
      </div>

      {/* Main content */}
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "clamp(16px,3vw,24px)",
        }}
        className="about-content-wrap"
      >
        {/* LEFT — Bio card */}
        <div
          className="animate-on-scroll"
          style={{
            flex: 1,
            minWidth: 0,
            opacity: 0,
            transform: "translateX(-30px)",
            transition: "opacity 0.8s ease 0.1s, transform 0.8s ease 0.1s",
          }}
        >
          <div
            style={{
              position: "relative",
              border: "1px solid rgba(240,165,0,0.15)",
              padding: "clamp(16px,3vw,28px)",
              background: "rgba(240,165,0,0.02)",
            }}
          >
            {/* Corner accents */}
            <div
              style={{
                position: "absolute",
                top: 0,
                left: "20px",
                width: "48px",
                height: "2px",
                background: "#f0a500",
              }}
            />
            <div
              style={{
                position: "absolute",
                bottom: 0,
                right: "20px",
                width: "48px",
                height: "2px",
                background: "#f0a500",
              }}
            />
            <div
              style={{
                position: "absolute",
                top: "8px",
                left: "8px",
                width: "8px",
                height: "8px",
                borderTop: "1px solid #f0a500",
                borderLeft: "1px solid #f0a500",
              }}
            />
            <div
              style={{
                position: "absolute",
                bottom: "8px",
                right: "8px",
                width: "8px",
                height: "8px",
                borderBottom: "1px solid #f0a500",
                borderRight: "1px solid #f0a500",
              }}
            />

            <p
              style={{
                fontSize: "clamp(12px,1.3vw,12px)",
                color: "#f0a500",
                letterSpacing: "3px",
                marginBottom: "16px",
              }}
            >
              DRIVER.BIO
            </p>

            <p
              style={{
                fontSize: "clamp(11px,1.8vw,14px)",
                color: "white",
                lineHeight: 1.9,
                letterSpacing: "0.5px",
                fontFamily: "sans-serif",
                margin: 0,
              }}
            >
              I am a final-year Computer Science student at the University of
              the Punjab, Lahore, passionate about building modern and
              responsive web applications.
            </p>
            <p
              style={{
                fontSize: "clamp(11px,1.8vw,14px)",
                color: "white",
                lineHeight: 1.9,
                letterSpacing: "0.5px",
                fontFamily: "sans-serif",
                marginTop: "14px",
              }}
            >
              During my internship at TheWebiestorm, I worked as a Frontend
              Developer — building real-world projects using React.js and
              Tailwind CSS. I also explored backend development with Node.js and
              MySQL.
            </p>
            <p
              style={{
                fontSize: "clamp(11px,1.8vw,14px)",
                color: "white",
                lineHeight: 1.9,
                letterSpacing: "0.5px",
                fontFamily: "sans-serif",
                marginTop: "14px",
              }}
            >
              I am currently deepening my skills in React.js and Node.js,
              building full-stack projects, and looking for a junior developer
              role where I can grow and deliver real value.
            </p>

            {/* Gold divider */}
            <div
              style={{
                height: "1px",
                background: "linear-gradient(90deg, #f0a500, transparent)",
                margin: "clamp(16px,3vw,24px) 0",
                width: "60%",
              }}
            />

            {/* Personal details */}
            <div
              style={{ display: "flex", flexDirection: "column", gap: "8px" }}
            >
              {[
                { label: "NAME", value: "Muhammad Fardeen" },
                { label: "DEGREE", value: "BS Computer Science" },
                { label: "UNIV", value: "University of Punjab" },
                { label: "CITY", value: "Lahore, Pakistan" },
                { label: "STATUS", value: "Final Year Student" },
                { label: "ROLE", value: "Frontend Developer" },
              ].map((item) => (
                <div
                  key={item.label}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "8px",
                    flexWrap: "wrap",
                  }}
                >
                  <span
                    style={{
                      fontSize: "clamp(10px,1.3vw,10px)",
                      color: "white",
                      letterSpacing: "3px",
                      minWidth: "60px",
                      flexShrink: 0,
                    }}
                  >
                    {item.label}
                  </span>
                  <span
                    style={{
                      fontSize: "clamp(11px,1.3vw,11px)",
                      color: "#f0a500",
                    }}
                  >
                    :
                  </span>
                  <span
                    style={{
                      fontSize: "clamp(12px,1.5vw,12px)",
                      color: "white",
                      letterSpacing: "1px",
                    }}
                  >
                    {item.value}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* RIGHT — Cards */}
        <div
          className="animate-on-scroll"
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "clamp(10px,2vw,14px)",
            opacity: 0,
            transform: "translateX(30px)",
            transition: "opacity 0.8s ease 0.2s, transform 0.8s ease 0.2s",
          }}
        >
          {/* Available for hire */}
          <div
            style={{
              border: "1px solid rgba(240,165,0,0.25)",
              padding: "clamp(12px,2vw,18px)",
              background: "rgba(240,165,0,0.02)",
              display: "flex",
              alignItems: "flex-start",
              gap: "12px",
            }}
          >
            <div
              style={{
                width: "10px",
                height: "10px",
                borderRadius: "50%",
                background: "#f0a500",
                flexShrink: 0,
                marginTop: "3px",
                boxShadow: "0 0 8px #f0a500",
                animation: "dotBlink 1.5s infinite",
              }}
            />
            <div>
              <p
                style={{
                  fontSize: "clamp(7px,1.2vw,8px)",
                  color: "white",
                  letterSpacing: "3px",
                  marginBottom: "6px",
                }}
              >
                SYSTEM STATUS
              </p>
              <p
                style={{
                  fontSize: "clamp(11px,2vw,13px)",
                  fontWeight: 700,
                  color: "#f0a500",
                  letterSpacing: "2px",
                  marginBottom: "4px",
                }}
              >
                AVAILABLE FOR HIRE
              </p>
              <p
                style={{
                  fontSize: "clamp(8px,1.3vw,10px)",
                  color: "white",
                  letterSpacing: "1px",
                  fontFamily: "sans-serif",
                }}
              >
                Open to junior roles and freelance projects
              </p>
            </div>
          </div>

          {/* Stats 2x2 grid */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: "clamp(8px,1.5vw,12px)",
            }}
          >
            {[
              { value: "3+", label: "PROJECTS BUILT", icon: "◈" },
              { value: "4mo", label: "INTERNSHIP", icon: "◉" },
              { value: "5+", label: "TECHNOLOGIES", icon: "◆" },
              { value: "100%", label: "DEDICATION", icon: "◎" },
            ].map((stat) => (
              <div
                key={stat.label}
                style={{
                  border: "1px solid rgba(240,165,0,0.1)",
                  padding: "clamp(12px,2vw,16px) 8px",
                  background: "rgba(240,165,0,0.02)",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  textAlign: "center",
                  gap: "4px",
                }}
              >
                <span
                  style={{ fontSize: "16px", color: "#f0a500", opacity: 0.6 }}
                >
                  {stat.icon}
                </span>
                <span
                  style={{
                    fontSize: "clamp(18px,3vw,24px)",
                    fontWeight: 900,
                    color: "#f0a500",
                  }}
                >
                  {stat.value}
                </span>
                <span
                  style={{
                    fontSize: "clamp(8px,1vw,8px)",
                    color: "white",
                    letterSpacing: "2px",
                  }}
                >
                  {stat.label}
                </span>
              </div>
            ))}
          </div>

          {/* Currently learning */}
          <div
            style={{
              border: "1px solid rgba(240,165,0,0.1)",
              padding: "clamp(12px,2vw,18px)",
              background: "rgba(240,165,0,0.02)",
            }}
          >
            <p
              style={{
                fontSize: "clamp(7px,1.2vw,8px)",
                color: "white",
                letterSpacing: "3px",
                marginBottom: "12px",
              }}
            >
              CURRENTLY UPGRADING
            </p>
            <div
              style={{ display: "flex", flexDirection: "column", gap: "10px" }}
            >
              {[
                {
                  tech: "Node.js + PostgreSQL",
                  status: "IN PROGRESS",
                  active: true,
                },
              ].map((item) => (
                <div
                  key={item.tech}
                  style={{ display: "flex", alignItems: "center", gap: "10px" }}
                >
                  <div
                    style={{
                      width: "5px",
                      height: "5px",
                      borderRadius: "50%",
                      background: "#f0a500",
                      flexShrink: 0,
                      animation: "dotBlink 2s infinite",
                    }}
                  />
                  <span
                    style={{
                      flex: 1,
                      fontSize: "clamp(8px,1.4vw,10px)",
                      color: "white",
                      letterSpacing: "1px",
                    }}
                  >
                    {item.tech}
                  </span>
                  <span
                    style={{
                      fontSize: "clamp(6px,1vw,8px)",
                      color: item.active ? "#f0a500" : "#333",
                      letterSpacing: "2px",
                      flexShrink: 0,
                    }}
                  >
                    {item.status}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* CV Button */}
          <a href="/Muhammad_Fardeen_CV.pdf" download="Muhammad_Fardeen_CV.pdf">
            <button
              style={{
                width: "100%",
                padding: "clamp(10px,2vw,14px)",
                background: "transparent",
                border: "1px solid rgba(240,165,0,0.3)",
                color: "#f0a500",
                fontSize: "clamp(8px,1.4vw,10px)",
                fontWeight: 700,
                letterSpacing: "3px",
                textTransform: "uppercase",
                cursor: "pointer",
                fontFamily: "monospace",
                transition: "all 0.3s",
              }}
              onMouseOver={(e) => {
                e.target.style.background = "rgba(240,165,0,0.08)";
                e.target.style.boxShadow = "0 0 16px rgba(240,165,0,0.2)";
              }}
              onMouseOut={(e) => {
                e.target.style.background = "transparent";
                e.target.style.boxShadow = "none";
              }}
            >
              [ DOWNLOAD CV ] ↓
            </button>
          </a>
        </div>
      </div>

      {/* Responsive layout style */}
      <style>{`
        .about-content-wrap {
          flex-direction: column;
        }
        @media (min-width: 768px) {
          .about-content-wrap {
            flex-direction: row !important;
            align-items: flex-start;
          }
          .about-content-wrap > div:last-child {
            width: clamp(240px, 35%, 320px);
            flex-shrink: 0;
          }
        }
        .animate-on-scroll.visible {
          opacity: 1 !important;
          transform: none !important;
        }
        @keyframes dotBlink {
          0%,100% { opacity: 1; }
          50%      { opacity: 0.3; }
        }
      `}</style>
    </section>
  );
};

export default About;
