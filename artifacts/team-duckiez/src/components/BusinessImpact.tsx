import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Link } from "wouter";

const CARDS = [
  {
    id: "01",
    plan: "The Sentry",
    icon: "⬡",
    iconBg: "#EEF4FB",
    iconColor: "#1e3a5f",
    metric: "40%",
    metricLabel: "Growth in organic traffic",
    description:
      "Foundational SEO architecture and high-performance routing that captures organic traffic, turning passive visitors into active leads.",
    accent: "#1e3a5f",
  },
  {
    id: "02",
    plan: "The Fortress",
    icon: "◈",
    iconBg: "#FDF5E8",
    iconColor: "#92600A",
    metric: "65%",
    metricLabel: "Reduction in manual effort",
    description:
      "Advanced automated workflows and CRM integration that eliminates manual follow-ups, allowing you to focus on closing deals.",
    accent: "#92600A",
  },
  {
    id: "03",
    plan: "The Director's Cut",
    icon: "✦",
    iconBg: "#F0F7F0",
    iconColor: "#1a4a1a",
    metric: "120%",
    metricLabel: "Increase in conversion rate",
    description:
      "Cinematic, immersive storytelling that builds unparalleled brand authority and justifies premium pricing for your services.",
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
        background: "#FFFFFF",
        padding: "clamp(5rem, 10vw, 8rem) clamp(1.5rem, 6vw, 5rem)",
      }}
    >
      {/* ── Blurred flower background ── */}
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          inset: 0,
          zIndex: 0,
          overflow: "hidden",
        }}
      >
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
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: "rgba(255,255,255,0.82)",
          }}
        />
      </div>

      {/* ── All content above background ── */}
      <div style={{ position: "relative", zIndex: 1, maxWidth: "1200px", margin: "0 auto" }}>

        {/* ── Header row ── */}
        <div
          style={{
            display: "flex",
            alignItems: "flex-start",
            justifyContent: "space-between",
            flexWrap: "wrap",
            gap: "1.5rem",
            marginBottom: "clamp(2.5rem, 5vw, 4.5rem)",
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
                fontSize: "0.7rem",
                fontWeight: 600,
                letterSpacing: "0.24em",
                textTransform: "uppercase",
                color: "#D4AF37",
                marginBottom: "0.75rem",
              }}
            >
              ✦ Business Impact
            </p>
            <h2
              style={{
                fontFamily: "var(--app-font-serif)",
                fontSize: "clamp(2rem, 4.5vw, 3.25rem)",
                fontWeight: 800,
                lineHeight: 1.1,
                letterSpacing: "-0.02em",
                color: "#111827",
                margin: 0,
              }}
            >
              Designed for{" "}
              <em style={{ fontStyle: "italic", fontWeight: 700, color: "#2D6A4F" }}>
                Scale
              </em>
            </h2>
            <p
              style={{
                fontFamily: "var(--app-font-sans)",
                fontSize: "clamp(0.88rem, 1.3vw, 1rem)",
                color: "#6B7280",
                lineHeight: 1.75,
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
                padding: "0.72rem 1.6rem",
                textDecoration: "none",
                boxShadow: "0 4px 18px rgba(17,24,39,0.18)",
                transition: "background 0.18s, box-shadow 0.18s, transform 0.18s",
              }}
              onMouseEnter={(e) => {
                const el = e.currentTarget as HTMLAnchorElement;
                el.style.background = "#1f2937";
                el.style.boxShadow = "0 8px 28px rgba(17,24,39,0.26)";
                el.style.transform = "translateY(-2px)";
              }}
              onMouseLeave={(e) => {
                const el = e.currentTarget as HTMLAnchorElement;
                el.style.background = "#111827";
                el.style.boxShadow = "0 4px 18px rgba(17,24,39,0.18)";
                el.style.transform = "translateY(0)";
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
            gap: "1.5rem",
          }}
        >
          {CARDS.map((card, i) => (
            <motion.div
              key={card.id}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, ease, delay: 0.18 + i * 0.1 }}
              style={{
                background: "#FFFFFF",
                borderRadius: "16px",
                border: "1px solid rgba(17,24,39,0.08)",
                boxShadow: "0 4px 24px rgba(0,0,0,0.05)",
                padding: "clamp(2rem, 3.5vw, 2.75rem)",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                minHeight: "360px",
                cursor: "default",
                transition: "transform 0.28s cubic-bezier(0.22,1,0.36,1), box-shadow 0.28s",
              }}
              whileHover={{
                y: -6,
                boxShadow: "0 20px 56px rgba(0,0,0,0.09)",
              }}
            >
              {/* Top: large icon + plan name + description */}
              <div>
                {/* Icon — large, above title */}
                <div
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    justifyContent: "center",
                    width: "3.25rem",
                    height: "3.25rem",
                    background: card.iconBg,
                    borderRadius: "12px",
                    marginBottom: "1.25rem",
                    fontSize: "1.5rem",
                    color: card.iconColor,
                  }}
                >
                  {card.icon}
                </div>

                {/* Plan name */}
                <div
                  style={{
                    fontFamily: "var(--app-font-sans)",
                    fontSize: "0.75rem",
                    fontWeight: 700,
                    letterSpacing: "0.12em",
                    textTransform: "uppercase",
                    color: card.iconColor,
                    opacity: 0.7,
                    marginBottom: "0.5rem",
                  }}
                >
                  {card.plan}
                </div>

                {/* Description */}
                <p
                  style={{
                    fontFamily: "var(--app-font-sans)",
                    fontSize: "clamp(0.85rem, 1.2vw, 0.95rem)",
                    lineHeight: 1.8,
                    color: "#6B7280",
                    maxWidth: "34ch",
                    margin: 0,
                  }}
                >
                  {card.description}
                </p>
              </div>

              {/* Bottom: big metric */}
              <div
                style={{
                  marginTop: "2.5rem",
                  paddingTop: "1.75rem",
                  borderTop: "1px solid rgba(17,24,39,0.07)",
                }}
              >
                <div
                  style={{
                    fontFamily: "var(--app-font-serif)",
                    fontSize: "clamp(3rem, 6vw, 4.5rem)",
                    fontWeight: 800,
                    lineHeight: 1,
                    color: "#111827",
                    letterSpacing: "-0.03em",
                  }}
                >
                  {card.metric}
                </div>
                <div
                  style={{
                    fontFamily: "var(--app-font-sans)",
                    fontSize: "0.78rem",
                    color: "#9CA3AF",
                    marginTop: "0.4rem",
                    letterSpacing: "0.03em",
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
