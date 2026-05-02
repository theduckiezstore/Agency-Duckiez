import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const cards = [
  {
    num: "01",
    headline: "Own Your\nCode",
    sub: "Total Sovereignty",
    body: "Your codebase, your domain, your data. We hand you the keys on day one. No lock-in. No monthly hostage fees.",
    accent: "#D4AF37",
    rotate: -4,
    x: -18,
    y: 12,
  },
  {
    num: "02",
    headline: "Always\nCurrent",
    sub: "Zero-Friction Promise",
    body: "Price changes, new products, location shifts — handled instantly. Your site will never fall behind your business.",
    accent: "#FDFDFD",
    rotate: -1.5,
    x: -6,
    y: 4,
  },
  {
    num: "03",
    headline: "3D-First\nEngineering",
    sub: "Elite Architecture",
    body: "Cinematic WebGL scenes, physics-based motion, and edge-deployed infrastructure. Senior-level rigor on every pixel.",
    accent: "#D4AF37",
    rotate: 2,
    x: 6,
    y: -4,
  },
  {
    num: "04",
    headline: "Built\nto Last",
    sub: "Premium Partnership",
    body: "We don't disappear after launch. Ongoing orchestration, performance monitoring, and creative support — indefinitely.",
    accent: "#FDFDFD",
    rotate: 5,
    x: 18,
    y: -10,
  },
];

export default function CardStack() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      style={{
        background: "#080808",
        padding: "clamp(6rem, 14vw, 12rem) clamp(1.5rem, 6vw, 6rem)",
        overflow: "hidden",
      }}
    >
      {/* Section label */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={inView ? { opacity: 1 } : {}}
        transition={{ duration: 1, delay: 0.1 }}
        style={{
          fontFamily: "var(--app-font-sans)",
          fontSize: "0.68rem",
          letterSpacing: "0.38em",
          textTransform: "uppercase",
          color: "rgba(212,175,55,0.5)",
          marginBottom: "clamp(4rem, 8vw, 7rem)",
        }}
      >
        ✦ Why Duckiez
      </motion.div>

      {/* Stack container */}
      <div
        ref={ref}
        style={{
          position: "relative",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          minHeight: "520px",
        }}
        className="card-stack-wrapper"
      >
        <style>{`
          @media (max-width: 768px) {
            .card-stack-wrapper {
              flex-direction: column !important;
              min-height: unset !important;
              gap: 1.5rem !important;
              align-items: stretch !important;
            }
            .stack-card {
              position: relative !important;
              transform: none !important;
              width: 100% !important;
              max-width: 100% !important;
            }
          }
        `}</style>

        {cards.map((card, i) => (
          <motion.div
            key={card.num}
            className="stack-card"
            initial={{
              opacity: 0,
              scale: 0.88,
              rotate: 0,
              x: 0,
              y: 60,
            }}
            animate={
              inView
                ? {
                    opacity: 1,
                    scale: 1,
                    rotate: card.rotate,
                    x: card.x,
                    y: card.y,
                  }
                : {}
            }
            transition={{
              type: "spring",
              stiffness: 280,
              damping: 28,
              delay: i * 0.13,
            }}
            whileHover={{
              scale: 1.04,
              rotate: 0,
              x: 0,
              y: -8,
              zIndex: 50,
              transition: { type: "spring", stiffness: 400, damping: 22 },
            }}
            style={{
              position: "absolute",
              width: "clamp(240px, 28vw, 340px)",
              background: i % 2 === 0 ? "#111111" : "#0f0f0f",
              border: "1px solid rgba(212,175,55,0.08)",
              padding: "clamp(2rem, 3vw, 2.8rem)",
              cursor: "default",
              zIndex: i,
              transformOrigin: "bottom center",
            }}
          >
            {/* Number */}
            <div
              style={{
                fontFamily: "var(--app-font-sans)",
                fontSize: "0.65rem",
                letterSpacing: "0.25em",
                color: "rgba(212,175,55,0.3)",
                marginBottom: "1.75rem",
              }}
            >
              {card.num}
            </div>

            {/* Headline */}
            <h3
              style={{
                fontFamily: "var(--app-font-serif)",
                fontSize: "clamp(2rem, 3.5vw, 3rem)",
                fontWeight: 900,
                lineHeight: 1.0,
                letterSpacing: "-0.02em",
                textTransform: "uppercase",
                color: card.accent,
                whiteSpace: "pre-line",
                marginBottom: "1.25rem",
              }}
            >
              {card.headline}
            </h3>

            {/* Sub-label */}
            <div
              style={{
                fontFamily: "var(--app-font-sans)",
                fontSize: "0.62rem",
                letterSpacing: "0.22em",
                textTransform: "uppercase",
                color: "rgba(212,175,55,0.38)",
                marginBottom: "1.25rem",
              }}
            >
              {card.sub}
            </div>

            {/* Body */}
            <p
              style={{
                fontFamily: "var(--app-font-sans)",
                fontSize: "0.85rem",
                lineHeight: 1.8,
                color: "rgba(253,253,253,0.38)",
              }}
            >
              {card.body}
            </p>

            {/* Gold accent line at bottom */}
            <div
              style={{
                position: "absolute",
                bottom: 0,
                left: 0,
                right: 0,
                height: "1px",
                background: `linear-gradient(90deg, transparent, ${card.accent === "#D4AF37" ? "rgba(212,175,55,0.3)" : "rgba(253,253,253,0.08)"}, transparent)`,
              }}
            />
          </motion.div>
        ))}
      </div>

      {/* Caption below stack — editorial note */}
      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.9, delay: cards.length * 0.13 + 0.3, ease: [0.22, 1, 0.36, 1] }}
        style={{
          fontFamily: "var(--app-font-sans)",
          fontSize: "0.78rem",
          letterSpacing: "0.06em",
          color: "rgba(253,253,253,0.2)",
          textAlign: "center",
          marginTop: "clamp(4rem, 8vw, 7rem)",
          fontStyle: "italic",
        }}
      >
        Hover each card. Every commitment is a contract.
      </motion.p>
    </section>
  );
}
