import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Link } from "wouter";

const CARDS = [
  {
    id: "01",
    plan: "The Sentry",
    icon: "⬡",
    metric: "40%",
    metricLabel: "Growth in organic traffic",
    description:
      "Foundational SEO architecture and high-performance routing that captures organic traffic, turning passive visitors into active leads.",
    bg: "#dce8f5",          /* light slate-blue  */
    accent: "#1e3a5f",
  },
  {
    id: "02",
    plan: "The Fortress",
    icon: "◈",
    metric: "65%",
    metricLabel: "Reduction in manual effort",
    description:
      "Advanced automated workflows and CRM integration that eliminates manual follow-ups, allowing you to focus on closing deals.",
    bg: "#f0e8d8",          /* soft sandstone    */
    accent: "#5c3d1e",
  },
  {
    id: "03",
    plan: "The Director's Cut",
    icon: "✦",
    metric: "120%",
    metricLabel: "Increase in conversion rate",
    description:
      "Cinematic, immersive 3D storytelling that builds unparalleled brand authority and justifies premium pricing for your services.",
    bg: "#d8ecd8",          /* muted sage-green  */
    accent: "#1a4a1a",
  },
];

const ease = [0.22, 1, 0.36, 1] as const;

export default function BusinessImpact() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const inView = useInView(sectionRef, { once: true, margin: "-15% 0px" });

  return (
    <section
      ref={sectionRef}
      style={{
        position: "relative",
        overflow: "hidden",
        padding: "clamp(5rem, 10vw, 8rem) clamp(1.5rem, 6vw, 5rem)",
      }}
    >
      {/* ── Flipped, blurred flower background ── */}
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          inset: 0,
          zIndex: 0,
          overflow: "hidden",
        }}
      >
        {/* scale(1.08) hides the soft edges produced by blur */}
        <img
          src="/flowers-bg.png"
          alt=""
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            objectPosition: "center",
            transform: "scaleX(-1) scale(1.08)",
            filter: "blur(10px)",
            willChange: "transform",
          }}
        />
        {/* Semi-transparent white wash — keeps cards legible */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: "rgba(255,255,255,0.72)",
          }}
        />
      </div>

      {/* All content sits above the background */}
      <div style={{ position: "relative", zIndex: 1, maxWidth: "1200px", margin: "0 auto" }}>

        {/* ── Header row ── */}
        <div
          style={{
            display: "flex",
            alignItems: "flex-start",
            justifyContent: "space-between",
            flexWrap: "wrap",
            gap: "1.5rem",
            marginBottom: "clamp(2.5rem, 5vw, 4rem)",
          }}
        >
          {/* Headline block */}
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.75, ease }}
          >
            <p
              style={{
                fontFamily: "var(--app-font-sans)",
                fontSize: "0.72rem",
                fontWeight: 600,
                letterSpacing: "0.22em",
                textTransform: "uppercase",
                color: "#D4AF37",
                marginBottom: "0.75rem",
              }}
            >
              + Business Impact
            </p>
            <h2
              style={{
                fontFamily: "var(--app-font-serif)",
                fontSize: "clamp(2rem, 4.5vw, 3.25rem)",
                fontWeight: 800,
                lineHeight: 1.1,
                color: "#111827",
                margin: 0,
              }}
            >
              Designed for{" "}
              <em
                style={{
                  fontStyle: "italic",
                  fontWeight: 700,
                  color: "#2D6A4F",
                }}
              >
                Scale
              </em>
            </h2>
            <p
              style={{
                fontFamily: "var(--app-font-sans)",
                fontSize: "clamp(0.88rem, 1.3vw, 1rem)",
                color: "#6b7280",
                lineHeight: 1.7,
                marginTop: "0.85rem",
                maxWidth: "44ch",
              }}
            >
              See how our architecture transforms your digital presence.
            </p>
          </motion.div>

          {/* "All Plans" capsule button */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.65, ease, delay: 0.12 }}
            style={{ flexShrink: 0, alignSelf: "center" }}
          >
            <Link
              href="/pricing"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "0.5rem",
                fontFamily: "var(--app-font-sans)",
                fontSize: "0.82rem",
                fontWeight: 600,
                color: "#ffffff",
                background: "#111827",
                borderRadius: "999px",
                padding: "0.7rem 1.6rem",
                textDecoration: "none",
                boxShadow: "0 4px 18px rgba(17,24,39,0.2)",
                transition: "background 0.18s, box-shadow 0.18s",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLAnchorElement).style.background = "#1f2937";
                (e.currentTarget as HTMLAnchorElement).style.boxShadow = "0 6px 24px rgba(17,24,39,0.32)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLAnchorElement).style.background = "#111827";
                (e.currentTarget as HTMLAnchorElement).style.boxShadow = "0 4px 18px rgba(17,24,39,0.2)";
              }}
            >
              All Plans
              <span
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  justifyContent: "center",
                  width: "1.35rem",
                  height: "1.35rem",
                  background: "rgba(255,255,255,0.15)",
                  borderRadius: "50%",
                  fontSize: "0.68rem",
                }}
              >
                ↗
              </span>
            </Link>
          </motion.div>
        </div>

        {/* ── 3-column card grid ── */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
            gap: "1.25rem",
          }}
        >
          {CARDS.map((card, i) => (
            <motion.div
              key={card.id}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, ease, delay: 0.18 + i * 0.1 }}
              style={{
                background: card.bg,
                borderRadius: "1.5rem",
                padding: "clamp(2rem, 3.5vw, 2.75rem)",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                minHeight: "340px",
                cursor: "default",
                transition: "transform 0.28s cubic-bezier(0.22,1,0.36,1), box-shadow 0.28s",
              }}
              whileHover={{ y: -6, boxShadow: "0 16px 48px rgba(0,0,0,0.09)" }}
            >
              {/* Top: plan name + icon + description */}
              <div>
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "0.55rem",
                    marginBottom: "1.25rem",
                  }}
                >
                  <span
                    style={{
                      fontSize: "1.1rem",
                      color: card.accent,
                      opacity: 0.75,
                    }}
                  >
                    {card.icon}
                  </span>
                  <span
                    style={{
                      fontFamily: "var(--app-font-sans)",
                      fontSize: "0.95rem",
                      fontWeight: 700,
                      color: card.accent,
                    }}
                  >
                    {card.plan}
                  </span>
                </div>

                <p
                  style={{
                    fontFamily: "var(--app-font-sans)",
                    fontSize: "clamp(0.85rem, 1.2vw, 0.95rem)",
                    lineHeight: 1.75,
                    color: card.accent,
                    opacity: 0.82,
                    maxWidth: "32ch",
                  }}
                >
                  {card.description}
                </p>
              </div>

              {/* Bottom: big metric */}
              <div style={{ marginTop: "2.5rem" }}>
                <div
                  style={{
                    fontFamily: "var(--app-font-serif)",
                    fontSize: "clamp(3rem, 6vw, 4.5rem)",
                    fontWeight: 800,
                    lineHeight: 1,
                    color: card.accent,
                    letterSpacing: "-0.02em",
                  }}
                >
                  {card.metric}
                </div>
                <div
                  style={{
                    fontFamily: "var(--app-font-sans)",
                    fontSize: "0.78rem",
                    color: card.accent,
                    opacity: 0.6,
                    marginTop: "0.4rem",
                    letterSpacing: "0.02em",
                  }}
                >
                  {card.metricLabel}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
