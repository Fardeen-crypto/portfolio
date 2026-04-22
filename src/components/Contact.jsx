// ============================================================
// Contact.jsx — "Start Engine" Section
// Contact form + social links
// ============================================================

import { useEffect, useRef, useState } from "react";

const Contact = () => {
  const sectionRef = useRef(null);
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState(null); // null | "sending" | "sent" | "error"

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

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // Form submit handler
  // Uses Formspree — free service for contact forms
  // Replace YOUR_FORM_ID with your actual Formspree form ID
  // Sign up free at formspree.io to get your form ID
  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("sending");
    try {
      const res = await fetch("https://formspree.io/f/mgorpagk", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (res.ok) {
        setStatus("sent");
        setForm({ name: "", email: "", message: "" });
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  };

  const inputStyle = {
    width: "100%",
    background: "rgba(240,165,0,0.03)",
    border: "1px solid rgba(240,165,0,0.15)",
    color: "#ccc",
    padding: "clamp(10px,2vw,14px) clamp(12px,2vw,16px)",
    fontSize: "clamp(10px,1.7vw,12px)",
    fontFamily: "monospace",
    letterSpacing: "1px",
    outline: "none",
    transition: "border-color 0.3s",
    boxSizing: "border-box",
  };

  return (
    <section
      id="contact"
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
            "radial-gradient(ellipse at 50% 80%,rgba(240,165,0,0.04) 0%,transparent 60%)",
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
            START ENGINE
          </h2>
          <span
            style={{
              fontSize: "clamp(10px,1.3vw,10px)",
              color: "#f0a500",
              letterSpacing: "3px",
            }}
          >
            Get in touch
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

      {/* Main content — form left, info right */}
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "clamp(16px,3vw,24px)",
          maxWidth: "1000px",
          margin: "0 auto",
        }}
        className="contact-wrap"
      >
        {/* LEFT — Contact form */}
        <div
          className="animate-on-scroll"
          style={{
            flex: 1,
            opacity: 0,
            transform: "translateX(-30px)",
            transition: "opacity 0.8s ease 0.1s, transform 0.8s ease 0.1s",
          }}
        >
          <div
            style={{
              border: "1px solid rgba(240,165,0,0.12)",
              padding: "clamp(16px,3vw,28px)",
              background: "rgba(240,165,0,0.02)",
              position: "relative",
            }}
          >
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

            <p
              style={{
                fontSize: "clamp(7px,1.3vw,9px)",
                color: "#f0a500",
                letterSpacing: "3px",
                marginBottom: "20px",
              }}
            >
              SEND_MESSAGE
            </p>

            <form
              onSubmit={handleSubmit}
              style={{
                display: "flex",
                flexDirection: "column",
                gap: "clamp(12px,2vw,16px)",
              }}
            >
              <div>
                <label
                  style={{
                    fontSize: "clamp(8px,1.2vw,9px)",
                    color: "white",
                    letterSpacing: "3px",
                    display: "block",
                    marginBottom: "6px",
                  }}
                >
                  YOUR_NAME
                </label>
                <input
                  type="text"
                  name="name"
                  required
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Muhammad Fardeen"
                  style={inputStyle}
                  onFocus={(e) =>
                    (e.target.style.borderColor = "rgba(240,165,0,0.5)")
                  }
                  onBlur={(e) =>
                    (e.target.style.borderColor = "rgba(240,165,0,0.15)")
                  }
                />
              </div>

              <div>
                <label
                  style={{
                    fontSize: "clamp(8px,1.2vw,9px)",
                    color: "white",
                    letterSpacing: "3px",
                    display: "block",
                    marginBottom: "6px",
                  }}
                >
                  YOUR_EMAIL
                </label>
                <input
                  type="email"
                  name="email"
                  required
                  value={form.email}
                  onChange={handleChange}
                  placeholder="email@example.com"
                  style={inputStyle}
                  onFocus={(e) =>
                    (e.target.style.borderColor = "rgba(240,165,0,0.5)")
                  }
                  onBlur={(e) =>
                    (e.target.style.borderColor = "rgba(240,165,0,0.15)")
                  }
                />
              </div>

              <div>
                <label
                  style={{
                    fontSize: "clamp(8px,1.2vw,9px)",
                    color: "white",
                    letterSpacing: "3px",
                    display: "block",
                    marginBottom: "6px",
                  }}
                >
                  MESSAGE
                </label>
                <textarea
                  name="message"
                  required
                  rows={5}
                  value={form.message}
                  onChange={handleChange}
                  placeholder="I would like to discuss a project..."
                  style={{
                    ...inputStyle,
                    resize: "vertical",
                    minHeight: "120px",
                  }}
                  onFocus={(e) =>
                    (e.target.style.borderColor = "rgba(240,165,0,0.5)")
                  }
                  onBlur={(e) =>
                    (e.target.style.borderColor = "rgba(240,165,0,0.15)")
                  }
                />
              </div>

              <button
                type="submit"
                disabled={status === "sending"}
                style={{
                  padding: "clamp(10px,2vw,14px)",
                  background:
                    status === "sent" ? "rgba(76,175,80,0.2)" : "#f0a500",
                  color: status === "sent" ? "#4caf50" : "#000",
                  fontSize: "clamp(10px,1.4vw,10px)",
                  fontWeight: 700,
                  letterSpacing: "3px",
                  textTransform: "uppercase",
                  border: status === "sent" ? "1px solid #4caf50" : "none",
                  cursor: status === "sending" ? "not-allowed" : "pointer",
                  fontFamily: "monospace",
                  transition: "all 0.3s",
                  opacity: status === "sending" ? 0.7 : 1,
                }}
              >
                {status === "sending"
                  ? "[ TRANSMITTING... ]"
                  : status === "sent"
                    ? "[ MESSAGE SENT ✓ ]"
                    : status === "error"
                      ? "[ RETRY → ]"
                      : "[ IGNITE → ]"}
              </button>

              {/* Form note */}
              <p
                style={{
                  fontSize: "clamp(9px,1.2vw,10px)",
                  color: "white",
                  letterSpacing: "1px",
                  textAlign: "center",
                }}
              >
                Powered by Formspree — replace YOUR_FORM_ID in Contact.jsx
              </p>
            </form>
          </div>
        </div>

        {/* RIGHT — Contact info */}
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
          {/* Info card */}
          <div
            style={{
              border: "1px solid rgba(240,165,0,0.12)",
              padding: "clamp(14px,2.5vw,22px)",
              background: "rgba(240,165,0,0.02)",
              position: "relative",
            }}
          >
            <div
              style={{
                position: "absolute",
                top: 0,
                left: "16px",
                width: "36px",
                height: "2px",
                background: "#f0a500",
              }}
            />
            <p
              style={{
                fontSize: "clamp(9px,1.2vw,9px)",
                color: "#f0a500",
                letterSpacing: "3px",
                marginBottom: "16px",
              }}
            >
              CONTACT_DATA
            </p>

            {[
              {
                label: "EMAIL",
                value: "fardeenm045@gmail.com",
                href: "mailto:fardeenm045@gmail.com",
              },
              {
                label: "LINKEDIN",
                value: "linkedin.com/in/muhammad-fardeen-19919238a",
                href: "https://linkedin.com/in/muhammad-fardeen-19919238a",
              },
              {
                label: "GITHUB",
                value: "github.com/Fardeen-crypto",
                href: "https://github.com/Fardeen-crypto",
              },
              {
                label: "LOCATION",
                value: "Lahore, Punjab, Pakistan",
                href: null,
              },
            ].map((item) => (
              <div
                key={item.label}
                style={{
                  display: "flex",
                  gap: "10px",
                  alignItems: "flex-start",
                  marginBottom: "9px",
                }}
              >
                <span
                  style={{
                    fontSize: "clamp(9px,1.2vw,9px)",
                    color: "white",
                    letterSpacing: "3px",
                    minWidth: "64px",
                    flexShrink: 0,
                    marginTop: "1px",
                  }}
                >
                  {item.label}
                </span>
                <span
                  style={{
                    fontSize: "clamp(9px,1.2vw,9px)",
                    color: "#f0a500",
                    marginTop: "1px",
                  }}
                >
                  :
                </span>
                {item.href ? (
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noreferrer"
                    style={{
                      fontSize: "clamp(8px,1.4vw,10px)",
                      color: "white",
                      letterSpacing: "0.5px",
                      textDecoration: "none",
                      transition: "color 0.2s",
                      wordBreak: "break-all",
                    }}
                    onMouseOver={(e) => (e.target.style.color = "#f0a500")}
                    onMouseOut={(e) => (e.target.style.color = "#666")}
                  >
                    {item.value}
                  </a>
                ) : (
                  <span
                    style={{
                      fontSize: "clamp(8px,1.4vw,10px)",
                      color: "white",
                      letterSpacing: "0.5px",
                    }}
                  >
                    {item.value}
                  </span>
                )}
              </div>
            ))}
          </div>

          {/* Availability card */}
          <div
            style={{
              border: "1px solid rgba(240,165,0,0.25)",
              padding: "clamp(14px,2.5vw,22px)",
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
                AVAILABILITY
              </p>
              <p
                style={{
                  fontSize: "clamp(11px,2vw,14px)",
                  fontWeight: 700,
                  color: "#f0a500",
                  letterSpacing: "2px",
                  marginBottom: "4px",
                }}
              >
                OPEN TO OPPORTUNITIES
              </p>
              <p
                style={{
                  fontSize: "clamp(8px,1.4vw,11px)",
                  color: "white",
                  letterSpacing: "0.5px",
                  fontFamily: "sans-serif",
                  lineHeight: 1.6,
                }}
              >
                Available for junior developer roles, freelance projects, and
                collaborations. Response within 24 hours.
              </p>
            </div>
          </div>

          {/* Response time */}
          <div
            style={{
              border: "1px solid rgba(240,165,0,0.08)",
              padding: "clamp(12px,2vw,16px)",
              background: "rgba(240,165,0,0.01)",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              flexWrap: "wrap",
              gap: "8px",
            }}
          >
            <span
              style={{
                fontSize: "clamp(7px,1.2vw,8px)",
                color: "white",
                letterSpacing: "2px",
              }}
            >
              AVG RESPONSE TIME
            </span>
            <span
              style={{
                fontSize: "clamp(12px,2vw,16px)",
                fontWeight: 900,
                color: "#f0a500",
              }}
            >
              &lt; 24 HRS
            </span>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div
        className="animate-on-scroll"
        style={{
          marginTop: "clamp(32px,5vw,60px)",
          textAlign: "center",
          opacity: 0,
          transform: "translateY(20px)",
          transition: "opacity 0.7s ease 0.3s, transform 0.7s ease 0.3s",
        }}
      >
        <div
          style={{
            height: "1px",
            background:
              "linear-gradient(90deg,transparent,rgba(240,165,0,0.2),transparent)",
            marginBottom: "24px",
          }}
        />
        <p
          style={{
            fontSize: "clamp(8px,1.4vw,10px)",
            color: "#f0a500",
            letterSpacing: "3px",
            marginBottom: "8px",
          }}
        >
          MF.DEV
        </p>
        <p
          style={{
            fontSize: "clamp(7px,1.2vw,9px)",
            color: "white",
            letterSpacing: "2px",
          }}
        >
          DESIGNED & BUILT BY MUHAMMAD FARDEEN · 2025
        </p>
        <p
          style={{
            fontSize: "clamp(7px,1.2vw,9px)",
            color: "white",
            letterSpacing: "2px",
            marginTop: "4px",
          }}
        >
          REACT.JS · TAILWIND CSS · GSAP · FRAMER MOTION
        </p>
      </div>

      <style>{`
        .contact-wrap { flex-direction: column; }
        @media (min-width: 768px) {
          .contact-wrap { flex-direction: row !important; align-items: flex-start; }
          .contact-wrap > div:last-child { width: clamp(260px, 38%, 340px); flex-shrink: 0; }
        }
        .animate-on-scroll.visible { opacity: 1 !important; transform: none !important; }
        @keyframes dotBlink { 0%,100%{opacity:1} 50%{opacity:0.3} }
      `}</style>
    </section>
  );
};

export default Contact;
