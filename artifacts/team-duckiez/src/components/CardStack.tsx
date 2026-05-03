import { useRef, useState } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useMotionValueEvent,
} from "framer-motion";

const cards = [
  {
    num: "01",
    headline: "Own Your\nCode",
    sub: "Total Sovereignty",
    body: "Your codebase, your domain, your data. We hand you the keys on day one. No lock-in. No monthly hostage fees.",
    accent: "#D4AF37",
  },
  {
    num: "02",
    headline: "Always\nCurrent",
    sub: "Zero-Friction Promise",
    body: "Price changes, new products, location shifts — handled instantly. Your site will never fall behind your business.",
    accent: "#FDFDFD",
  },
  {
    num: "03",
    headline: "3D-First\nEngineering",
    sub: "Elite Architecture",
    body: "Cinematic WebGL scenes, physics-based motion, and edge-deployed infrastructure. Senior-level rigor on every pixel.",
    accent: "#D4AF37",
  },
  {
    num: "04",
    headline: "Built\nto Last",
    sub: "Premium Partnership",
    body: "We don't disappear after launch. Ongoing orchestration, performance monitoring, and creative support — indefinitely.",
    accent: "#FDFDFD",
  },
];

export default function CardStack() {
  /* ── scroll-driven card reveal ──────────────────────────────── */
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeCard, setActiveCard] = useState(0);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  /* Track which card is centred so the progress list can update */
  useMotionValueEvent(scrollYProgress, "change", (v) => {
    setActiveCard(Math.min(Math.floor(v * cards.length), cards.length - 1));
  });

  /* Cards track moves up: card 0 visible at 0%, card N-1 at 100% */
  const y = useTransform(
    scrollYProgress,
    [0, 1],
    ["0vh", `${-(cards.length - 1) * 100}vh`]
  );

  return (
    /*
     * Outer container is (cards.length × 100vh) tall — this is the
     * "scroll runway." Everything inside is sticky so the section
     * stays pinned while the runway scrolls underneath it.
     */
    <section
      ref={containerRef}
      style={{ height: `${cards.length * 100}vh`, background: "#080808" }}
    >
      {/* ── Sticky viewport — 100 vh tall, always in view ── */}
      <div
        style={{
          position: "sticky",
          top: 0,
          height: "100vh",
          overflow: "hidden",
          display: "flex",
        }}
        className="card-sticky-inner"
      >
        <style>{`
          /* Mobile: disable sticky scroll, stack cards normally */
          @media (max-width: 767px) {
            section[data-cardstack] {
              height: auto !important;
            }
            .card-sticky-inner {
              position: relative !important;
              height: auto !important;
              flex-direction: column !important;
            }
            .card-left-panel {
              padding: 3rem 1.5rem 2rem !important;
              border-right: none !important;
              border-bottom: 1px solid rgba(212,175,55,0.08) !important;
            }
            .card-right-panel {
              height: auto !important;
              overflow: visible !important;
            }
            .card-track {
              transform: none !important;
            }
            .card-slot {
              height: auto !important;
              padding: 1.5rem !important;
            }
          }
        `}</style>

        {/* ════════════════════════════════════════════════════
            LEFT PANEL — static text + progress indicator
        ════════════════════════════════════════════════════ */}
        <div
          className="card-left-panel"
          style={{
            flex: "0 0 clamp(260px, 38%, 460px)",
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            padding: "0 clamp(2rem, 5vw, 5rem)",
            borderRight: "1px solid rgba(212,175,55,0.06)",
          }}
        >
          {/* Eyebrow */}
          <div
            style={{
              fontFamily: "var(--app-font-sans)",
              fontSize: "0.65rem",
              letterSpacing: "0.38em",
              textTransform: "uppercase",
              color: "rgba(212,175,55,0.5)",
              marginBottom: "2rem",
            }}
          >
            ✦ Why Duckiez
          </div>

          {/* Heading */}
          <h2
            style={{
              fontFamily: "var(--app-font-serif)",
              fontSize: "clamp(2.2rem, 4.5vw, 4rem)",
              fontWeight: 900,
              lineHeight: 1.05,
              letterSpacing: "-0.025em",
              color: "#FDFDFD",
              marginBottom: "1.25rem",
            }}
          >
            Every Promise
            <br />
            <em style={{ color: "#D4AF37", fontStyle: "italic" }}>
              Is A Contract.
            </em>
          </h2>

          <p
            style={{
              fontFamily: "var(--app-font-sans)",
              fontSize: "0.88rem",
              lineHeight: 1.85,
              color: "rgba(253,253,253,0.35)",
              maxWidth: "34ch",
              marginBottom: "3rem",
            }}
          >
            Four commitments we make to every client. Scroll to read each one.
          </p>

          {/* ── Progress list ── */}
          <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
            {cards.map((card, i) => (
              <div
                key={i}
                style={{ display: "flex", alignItems: "center", gap: "0.85rem" }}
              >
                {/* Animated dash */}
                <motion.div
                  animate={{
                    width: activeCard === i ? "2rem" : "0.45rem",
                    background:
                      activeCard === i
                        ? "#D4AF37"
                        : "rgba(212,175,55,0.2)",
                  }}
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                  style={{ height: "2px", borderRadius: "999px", flexShrink: 0 }}
                />
                {/* Label */}
                <motion.span
                  animate={{
                    color:
                      activeCard === i
                        ? "rgba(253,253,253,0.85)"
                        : "rgba(253,253,253,0.2)",
                  }}
                  transition={{ duration: 0.35 }}
                  style={{
                    fontFamily: "var(--app-font-sans)",
                    fontSize: "0.65rem",
                    letterSpacing: "0.18em",
                    textTransform: "uppercase",
                  }}
                >
                  {card.sub}
                </motion.span>
              </div>
            ))}
          </div>
        </div>

        {/* ════════════════════════════════════════════════════
            RIGHT PANEL — clipping window + moving card track
        ════════════════════════════════════════════════════ */}
        <div
          className="card-right-panel"
          style={{
            flex: 1,
            height: "100vh",
            overflow: "hidden",   /* clips the moving track */
            position: "relative",
          }}
        >
          {/* The track moves upward on scroll — each slot is 100vh */}
          <motion.div
            className="card-track"
            style={{ y }}
          >
            {cards.map((card, i) => (
              <div
                key={i}
                className="card-slot"
                style={{
                  height: "100vh",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  padding: "2rem clamp(2rem, 6vw, 5rem)",
                }}
              >
                {/* ── Card face ── */}
                <motion.div
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-20%" }}
                  transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                  style={{
                    width: "100%",
                    maxWidth: "460px",
                    background: i % 2 === 0 ? "#111111" : "#141414",
                    border: "1px solid rgba(212,175,55,0.09)",
                    borderRadius: "6px",
                    padding: "clamp(2.5rem, 4vw, 3.5rem)",
                    position: "relative",
                    boxShadow: "0 32px 80px rgba(0,0,0,0.55)",
                  }}
                >
                  {/* Number */}
                  <div
                    style={{
                      fontFamily: "var(--app-font-sans)",
                      fontSize: "0.62rem",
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
                      fontSize: "clamp(2.4rem, 5vw, 3.75rem)",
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
                      fontSize: "0.6rem",
                      letterSpacing: "0.24em",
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
                      fontSize: "0.88rem",
                      lineHeight: 1.85,
                      color: "rgba(253,253,253,0.42)",
                      margin: 0,
                    }}
                  >
                    {card.body}
                  </p>

                  {/* Bottom accent line */}
                  <div
                    style={{
                      position: "absolute",
                      bottom: 0,
                      left: 0,
                      right: 0,
                      height: "1px",
                      borderRadius: "0 0 6px 6px",
                      background: `linear-gradient(90deg, transparent, ${
                        card.accent === "#D4AF37"
                          ? "rgba(212,175,55,0.25)"
                          : "rgba(253,253,253,0.06)"
                      }, transparent)`,
                    }}
                  />
                </motion.div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
