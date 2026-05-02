import { useState } from "react";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const stats = [
  { value: "50+", label: "Projects Delivered" },
  { value: "4+",  label: "Years of Craft" },
  { value: "10M+",label: "Viewers Reached" },
  { value: "∞",   label: "Passion Poured" },
];

const team = [
  { name: "The Director",  role: "Creative Lead",  emoji: "🦆" },
  { name: "The Animator",  role: "Motion & Film",   emoji: "🎬" },
  { name: "The Dev Duck",  role: "Game & Web",      emoji: "💻" },
  { name: "The Composer",  role: "Sound & Score",   emoji: "🎵" },
];

const ease: [number, number, number, number] = [0.22, 1, 0.36, 1];

function Reveal({
  children,
  delay = 0,
  className = "",
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 36 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.9, ease, delay }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

function HoverWord({ word, emoji }: { word: string; emoji: string }) {
  const [hovered, setHovered] = useState(false);
  return (
    <span
      className="relative inline-block cursor-default"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {hovered && (
        <span
          className="absolute left-1/2 pointer-events-none select-none"
          style={{
            top: "-1.6em",
            transform: "translateX(-50%)",
            fontSize: "1.1em",
            animation: "floatUp 0.4s ease-out forwards",
          }}
        >
          {emoji}
        </span>
      )}
      {word}
    </span>
  );
}

export default function AboutSection() {
  return (
    <section
      id="about"
      className="relative"
      style={{ background: "#FFFFFF", padding: "clamp(5rem, 12vw, 10rem) clamp(1.5rem, 6vw, 6rem)" }}
    >
      <style>{`
        @keyframes floatUp {
          0%   { opacity: 0; transform: translateX(-50%) translateY(4px) scale(0.6); }
          60%  { opacity: 1; transform: translateX(-50%) translateY(-8px) scale(1.1); }
          100% { opacity: 1; transform: translateX(-50%) translateY(-10px) scale(1); }
        }
      `}</style>

      <div style={{ maxWidth: "1200px", margin: "0 auto" }}>

        {/* Section label */}
        <Reveal>
          <div
            style={{
              fontFamily: "var(--app-font-sans)",
              fontSize: "0.68rem",
              fontWeight: 600,
              letterSpacing: "0.3em",
              textTransform: "uppercase",
              color: "#D4AF37",
              marginBottom: "clamp(2rem, 5vw, 4rem)",
            }}
          >
            ✦ Our Story
          </div>
        </Reveal>

        {/* Asymmetric grid: headline left, manifesto right */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            columnGap: "clamp(3rem, 7vw, 8rem)",
            alignItems: "start",
            marginBottom: "clamp(4rem, 10vw, 8rem)",
          }}
          className="editorial-about-grid"
        >
          <style>{`
            @media (max-width: 768px) {
              .editorial-about-grid { grid-template-columns: 1fr !important; }
            }
          `}</style>

          {/* Left — massive heading */}
          <Reveal>
            <h2
              style={{
                fontFamily: "var(--app-font-serif)",
                fontSize: "clamp(3rem, 6vw, 5.5rem)",
                fontWeight: 900,
                lineHeight: 1.05,
                letterSpacing: "-0.025em",
                color: "#111827",
                marginBottom: "2.5rem",
              }}
            >
              <span style={{ color: "#D4AF37" }}>Built</span>
              <br />to Defy
              <br />Gravity.
            </h2>

            {/* Pillars */}
            <div style={{ display: "flex", flexDirection: "column", gap: "2rem" }}>
              {[
                { icon: "🔐", title: "Total Sovereignty", desc: "You own your code, your domain, and your data. We are your architects — this is your fortress." },
                { icon: "⚡", title: "Zero-Friction Promise", desc: "Price changes, new products, location shifts — handled instantly. Your site will never be outdated." },
                { icon: "🏆", title: "Elite Engineering", desc: "From cinematic visuals to lightning-fast edge deployment, senior-level rigor on every pixel." },
              ].map((item, i) => (
                <Reveal key={item.title} delay={i * 0.1}>
                  <div style={{ display: "flex", gap: "1.25rem", alignItems: "flex-start" }}>
                    <div
                      style={{
                        width: "1px",
                        background: "rgba(212,175,55,0.35)",
                        alignSelf: "stretch",
                        flexShrink: 0,
                      }}
                    />
                    <div>
                      <div
                        style={{
                          fontFamily: "var(--app-font-sans)",
                          fontWeight: 700,
                          fontSize: "0.8rem",
                          letterSpacing: "0.12em",
                          textTransform: "uppercase",
                          color: "#111827",
                          marginBottom: "0.4rem",
                        }}
                      >
                        {item.title}
                      </div>
                      <div
                        style={{
                          fontFamily: "var(--app-font-sans)",
                          fontSize: "0.9rem",
                          lineHeight: 1.8,
                          color: "#6B7280",
                        }}
                      >
                        {item.desc}
                      </div>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </Reveal>

          {/* Right — founder letter */}
          <Reveal delay={0.15}>
            <p
              style={{
                fontFamily: "var(--app-font-serif)",
                fontSize: "clamp(1.05rem, 1.5vw, 1.2rem)",
                lineHeight: 2,
                color: "#374151",
                fontStyle: "italic",
                marginBottom: "3rem",
              }}
            >
              {`"I founded this agency because I believe that in a world of static, cookie-cutter websites, every business deserves a digital home that breathes, moves, and defies gravity."`}
            </p>
            <p
              style={{
                fontFamily: "var(--app-font-sans)",
                fontSize: "0.9rem",
                lineHeight: 1.9,
                color: "#6B7280",
                marginBottom: "3rem",
              }}
            >
              You aren't just buying a website — you are investing in a Digital Asset. A high-performance tool designed to work for you 24/7 while you focus on what you do best.
            </p>

            {/* Attribution */}
            <div
              style={{
                fontFamily: "var(--app-font-sans)",
                fontSize: "0.75rem",
                letterSpacing: "0.14em",
                textTransform: "uppercase",
                color: "#9CA3AF",
                paddingTop: "1.5rem",
                borderTop: "1px solid rgba(17,24,39,0.08)",
              }}
            >
              — Tony N., Lead Architect &nbsp;·&nbsp;{" "}
              <a href="mailto:theduckiezstore@gmail.com" style={{ color: "#D4AF37", textDecoration: "none" }}>
                theduckiezstore@gmail.com
              </a>
            </div>

            {/* Team — editorial rows */}
            <div style={{ marginTop: "3.5rem" }}>
              <div
                style={{
                  fontFamily: "var(--app-font-sans)",
                  fontSize: "0.65rem",
                  fontWeight: 600,
                  letterSpacing: "0.3em",
                  textTransform: "uppercase",
                  color: "#9CA3AF",
                  marginBottom: "1.5rem",
                }}
              >
                The Crew
              </div>
              {team.map((member, i) => (
                <Reveal key={member.name} delay={i * 0.08}>
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      padding: "1rem 0",
                      borderBottom: "1px solid rgba(17,24,39,0.07)",
                    }}
                  >
                    <div
                      style={{
                        fontFamily: "var(--app-font-serif)",
                        fontSize: "1rem",
                        fontWeight: 600,
                        color: "#111827",
                      }}
                    >
                      {member.emoji} {member.name}
                    </div>
                    <div
                      style={{
                        fontFamily: "var(--app-font-sans)",
                        fontSize: "0.72rem",
                        letterSpacing: "0.15em",
                        textTransform: "uppercase",
                        color: "#9CA3AF",
                      }}
                    >
                      {member.role}
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </Reveal>
        </div>

        {/* Stats */}
        <div
          style={{
            borderTop: "1px solid rgba(17,24,39,0.08)",
            paddingTop: "clamp(3rem, 6vw, 5rem)",
            display: "grid",
            gridTemplateColumns: "repeat(4, 1fr)",
            gap: "2rem",
          }}
          className="editorial-stats-grid"
        >
          <style>{`
            @media (max-width: 640px) {
              .editorial-stats-grid { grid-template-columns: repeat(2, 1fr) !important; }
            }
          `}</style>
          {stats.map((stat, i) => (
            <Reveal key={stat.label} delay={i * 0.1}>
              <div>
                <div
                  style={{
                    fontFamily: "var(--app-font-serif)",
                    fontSize: "clamp(2.5rem, 5vw, 4rem)",
                    fontWeight: 900,
                    lineHeight: 1,
                    color: "#D4AF37",
                    marginBottom: "0.75rem",
                    letterSpacing: "-0.02em",
                  }}
                >
                  {stat.value}
                </div>
                <div
                  style={{
                    fontFamily: "var(--app-font-sans)",
                    fontSize: "0.68rem",
                    letterSpacing: "0.25em",
                    textTransform: "uppercase",
                    color: "#9CA3AF",
                  }}
                >
                  {stat.label}
                </div>
              </div>
            </Reveal>
          ))}
        </div>

      </div>
    </section>
  );
}
