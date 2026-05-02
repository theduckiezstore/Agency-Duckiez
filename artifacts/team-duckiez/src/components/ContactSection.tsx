import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { Link } from "wouter";
import ProjectInitializationPortal from "./ProjectInitializationPortal";

const ease: [number, number, number, number] = [0.22, 1, 0.36, 1];

const contacts = [
  { label: "Email",     value: "theduckiezstore@gmail.com", href: "mailto:theduckiezstore@gmail.com?subject=Project Inquiry: Team Duckiez Service" },
  { label: "Instagram", value: "@toniez.ng",                href: "https://www.instagram.com/toniez.ng" },
  { label: "Phone",     value: "+1 (945) 334-9791",         href: "tel:+19453349791" },
];

export default function ContactSection() {
  const [portalOpen, setPortalOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <>
      <ProjectInitializationPortal isOpen={portalOpen} onClose={() => setPortalOpen(false)} />
      <section
        id="contact"
        style={{
          background: "#0D0D0D",
          padding: "clamp(5rem, 12vw, 10rem) clamp(1.5rem, 6vw, 6rem)",
        }}
      >
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1, ease }}
        >
          {/* Label */}
          <div
            style={{
              fontFamily: "var(--app-font-sans)",
              fontSize: "0.68rem",
              letterSpacing: "0.38em",
              textTransform: "uppercase",
              color: "rgba(212,175,55,0.55)",
              marginBottom: "clamp(1.5rem, 3vw, 2.5rem)",
            }}
          >
            ✦ Let's Collaborate
          </div>

          {/* Massive headline */}
          <h2
            style={{
              fontFamily: "var(--app-font-serif)",
              fontSize: "clamp(3.5rem, 9vw, 9rem)",
              fontWeight: 900,
              lineHeight: 0.95,
              textTransform: "uppercase",
              letterSpacing: "-0.02em",
              marginBottom: "clamp(3rem, 6vw, 5rem)",
            }}
          >
            <span style={{ color: "#D4AF37" }}>Ready</span>
            <br />
            <span style={{ color: "#FDFDFD" }}>to Make</span>
            <br />
            <span style={{ color: "rgba(253,253,253,0.25)" }}>Magic?</span>
          </h2>

          {/* Asymmetric row: copy left, CTAs right */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              columnGap: "clamp(3rem, 6vw, 8rem)",
              alignItems: "end",
              marginBottom: "clamp(4rem, 8vw, 7rem)",
            }}
            className="contact-grid"
          >
            <style>{`
              @media (max-width: 640px) {
                .contact-grid { grid-template-columns: 1fr !important; gap: 2.5rem !important; }
              }
            `}</style>

            <p
              style={{
                fontFamily: "var(--app-font-sans)",
                fontSize: "1rem",
                lineHeight: 1.85,
                color: "rgba(253,253,253,0.42)",
                maxWidth: "44ch",
              }}
            >
              Have a project in mind? Whether it's a landing page, a local business suite, or a cinematic 3D experience — we'd love to hear from you.
            </p>

            <div style={{ display: "flex", flexDirection: "column", gap: "1rem", alignItems: "flex-start" }}>
              <button
                onClick={() => setPortalOpen(true)}
                className="cta-btn"
                style={{ border: "none", cursor: "pointer", padding: "1rem 2.5rem", fontSize: "0.8rem" }}
              >
                Start a Project
              </button>
              <div style={{ display: "flex", gap: "1rem" }}>
                <a
                  href="https://teamduckiez.vercel.app"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="outline-btn"
                  style={{ padding: "0.8rem 1.5rem", fontSize: "0.78rem" }}
                >
                  Visit Portfolio
                </a>
                <Link
                  href="/pricing"
                  className="outline-btn"
                  style={{ padding: "0.8rem 1.5rem", fontSize: "0.78rem" }}
                >
                  View Pricing
                </Link>
              </div>
            </div>
          </div>

          {/* Contact list — editorial open rows */}
          <div style={{ borderTop: "1px solid rgba(212,175,55,0.1)" }}>
            {contacts.map((c, i) => (
              <motion.a
                key={c.label}
                href={c.href}
                target={c.href.startsWith("http") ? "_blank" : undefined}
                rel={c.href.startsWith("http") ? "noopener noreferrer" : undefined}
                initial={{ opacity: 0, y: 18 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.7, ease, delay: 0.2 + i * 0.1 }}
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  padding: "1.5rem 0",
                  borderBottom: "1px solid rgba(212,175,55,0.07)",
                  textDecoration: "none",
                  cursor: "pointer",
                }}
                whileHover={{ x: 6 }}
              >
                <span
                  style={{
                    fontFamily: "var(--app-font-sans)",
                    fontSize: "0.65rem",
                    letterSpacing: "0.3em",
                    textTransform: "uppercase",
                    color: "rgba(212,175,55,0.35)",
                  }}
                >
                  {c.label}
                </span>
                <span
                  style={{
                    fontFamily: "var(--app-font-serif)",
                    fontSize: "clamp(0.9rem, 1.5vw, 1.15rem)",
                    fontWeight: 500,
                    color: "#D4AF37",
                    letterSpacing: "0.01em",
                  }}
                >
                  {c.value}
                </span>
              </motion.a>
            ))}
          </div>
        </motion.div>
      </section>
    </>
  );
}
