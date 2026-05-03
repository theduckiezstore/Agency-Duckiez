import { useRef, useState } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useMotionValueEvent,
  type MotionValue,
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

const N = cards.length; // 4

/*
  Scroll runway layout:
    Each card uses 2 scroll segments (100vh each):
      segment A: card slides from bottom → halfway up
      segment B: card finishes from halfway → final resting position
    After all 4 cards: 2 more segments for the fan spread
    Total: (4 × 2) + 2 = 10 segments × 100vh = 1000vh
*/
const SEGS_PER_CARD = 2;
const FAN_SEGS      = 2;
const TOTAL_SEGS    = N * SEGS_PER_CARD + FAN_SEGS; // 10
const FAN_START     = (N * SEGS_PER_CARD) / TOTAL_SEGS; // 0.8

/* Natural landing tilt for each card — slight, like tossed on a table */
const LAND_ROT = [-3.5, 2.2, -1.8, 2.8];
/* Final fan rotation spread */
const FAN_ROT  = [-28, -9, 10, 26];
/* Final fan horizontal spread (px) */
const FAN_X    = [-155, -52, 52, 155];
/* Slight vertical arc in fan (px) */
const FAN_Y_PX = [18, -6, -6, 18];

/* ─────────────────────────────────────────────────────────────
   Individual card — two-step entry then waits for fan
───────────────────────────────────────────────────────────── */
function CardItem({
  card,
  index,
  scrollYProgress,
}: {
  card: (typeof cards)[0];
  index: number;
  scrollYProgress: MotionValue<number>;
}) {
  /*
    Card i scroll ranges:
      enterStart = (i * 2)     / 10   →  0, 0.2, 0.4, 0.6
      enterMid   = (i * 2 + 1) / 10   →  0.1, 0.3, 0.5, 0.7
      enterEnd   = (i * 2 + 2) / 10   →  0.2, 0.4, 0.6, 0.8
  */
  const enterStart = (index * SEGS_PER_CARD) / TOTAL_SEGS;
  const enterMid   = (index * SEGS_PER_CARD + 1) / TOTAL_SEGS;
  const enterEnd   = (index * SEGS_PER_CARD + SEGS_PER_CARD) / TOTAL_SEGS;

  /*
    Y:
      Before entry → 105vh below (off screen)
      After 1st scroll → 28vh below center (lower half of panel, visible)
      After 2nd scroll → 0 (settled at center)
      Fan phase → slight arc per card
  */
  const y = useTransform(
    scrollYProgress,
    [enterStart, enterMid, enterEnd, FAN_START, 1],
    ["105vh",    "28vh",   "0px",    "0px",     `${FAN_Y_PX[index]}px`]
  );

  /*
    Rotate: slight CCW spin on entry → land tilt → fan
  */
  const rotate = useTransform(
    scrollYProgress,
    [enterStart, enterMid, enterEnd, FAN_START, 1],
    [5,          2,        LAND_ROT[index], LAND_ROT[index], FAN_ROT[index]]
  );

  /* Horizontal: only moves during fan phase */
  const x = useTransform(
    scrollYProgress,
    [FAN_START, 1],
    [0, FAN_X[index]]
  );

  /* Scale: tiny on entry, expands to full by enterEnd */
  const scale = useTransform(
    scrollYProgress,
    [enterStart, enterEnd],
    [0.86, 1]
  );

  /*
    Opacity: SNAP to 1 exactly at enterStart — no ghost before that.
    A near-zero range makes it effectively instant.
  */
  const opacity = useTransform(
    scrollYProgress,
    [Math.max(0, enterStart - 0.001), enterStart + 0.001],
    [0, 1]
  );

  return (
    /* Centering layer — transforms radiate from the panel centre */
    <div
      style={{
        position: "absolute",
        inset: 0,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        zIndex: index,        /* later cards sit on top */
        pointerEvents: "none",
      }}
    >
      <motion.div
        style={{
          x,
          y,
          rotate,
          scale,
          opacity,
          pointerEvents: "auto",
          width: "min(440px, 82vw)",
          background: index % 2 === 0 ? "#111111" : "#131313",
          border: "1px solid rgba(212,175,55,0.10)",
          borderRadius: "10px",
          padding: "clamp(2.5rem, 4vw, 3.5rem)",
          position: "relative",
          boxShadow: "0 40px 100px rgba(0,0,0,0.75), 0 8px 24px rgba(0,0,0,0.4)",
          flexShrink: 0,
        }}
      >
        {/* Number */}
        <div
          style={{
            fontFamily: "var(--app-font-sans)",
            fontSize: "0.62rem",
            letterSpacing: "0.25em",
            color: "rgba(212,175,55,0.32)",
            marginBottom: "1.75rem",
          }}
        >
          {card.num}
        </div>

        {/* Headline */}
        <h3
          style={{
            fontFamily: "var(--app-font-serif)",
            fontSize: "clamp(2.2rem, 4.5vw, 3.6rem)",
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
            color: "rgba(212,175,55,0.40)",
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
            color: "rgba(253,253,253,0.45)",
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
            borderRadius: "0 0 10px 10px",
            background: `linear-gradient(90deg, transparent, ${
              card.accent === "#D4AF37"
                ? "rgba(212,175,55,0.28)"
                : "rgba(253,253,253,0.07)"
            }, transparent)`,
          }}
        />
      </motion.div>
    </div>
  );
}

/* ─────────────────────────────────────────────────────────────
   Main export
───────────────────────────────────────────────────────────── */
export default function CardStack() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeCard, setActiveCard] = useState(0);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  /* Active card = which pair of segments we're currently in */
  useMotionValueEvent(scrollYProgress, "change", (v) => {
    const idx = Math.floor(v * TOTAL_SEGS / SEGS_PER_CARD);
    setActiveCard(Math.min(idx, N - 1));
  });

  return (
    <section
      ref={containerRef}
      data-cardstack
      style={{ height: `${TOTAL_SEGS * 100}vh` }}
    >
      {/* ── Sticky viewport — pinned for the full scroll runway ── */}
      <div
        className="card-sticky-inner"
        style={{
          position: "sticky",
          top: 0,
          height: "100vh",
          overflow: "hidden",
          display: "flex",
        }}
      >
        <style>{`
          @media (max-width: 767px) {
            [data-cardstack] { height: auto !important; }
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
            .card-right-panel { display: none !important; }
            .card-mobile-list { display: flex !important; }
          }
        `}</style>

        {/* ── Background: ocean/boats image + dark scrim ── */}
        <div aria-hidden="true" style={{ position: "absolute", inset: 0, zIndex: 0 }}>
          <img
            src="/cardstack-bg.jpg"
            alt=""
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              objectPosition: "center 30%",
            }}
          />
          <div
            style={{
              position: "absolute",
              inset: 0,
              background:
                "linear-gradient(135deg, rgba(6,6,6,0.85) 0%, rgba(8,8,8,0.70) 50%, rgba(4,4,4,0.80) 100%)",
            }}
          />
        </div>

        {/* ── Left panel ── */}
        <div
          className="card-left-panel"
          style={{
            flex: "0 0 clamp(260px, 38%, 460px)",
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            padding: "0 clamp(2rem, 5vw, 5rem)",
            borderRight: "1px solid rgba(212,175,55,0.06)",
            position: "relative",
            zIndex: 10,
          }}
        >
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

          {/* Progress indicator */}
          <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
            {cards.map((card, i) => (
              <div key={i} style={{ display: "flex", alignItems: "center", gap: "0.85rem" }}>
                <motion.div
                  animate={{
                    width:      activeCard === i ? "2rem" : "0.45rem",
                    background: activeCard === i ? "#D4AF37" : "rgba(212,175,55,0.2)",
                  }}
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                  style={{ height: "2px", borderRadius: "999px", flexShrink: 0 }}
                />
                <motion.span
                  animate={{
                    color: activeCard === i
                      ? "rgba(253,253,253,0.85)"
                      : "rgba(253,253,253,0.22)",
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

        {/* ── Right panel: stacking + fan arena (desktop) ── */}
        <div
          className="card-right-panel"
          style={{
            flex: 1,
            height: "100vh",
            position: "relative",
            overflow: "hidden",
            zIndex: 10,
          }}
        >
          {cards.map((card, i) => (
            <CardItem
              key={i}
              card={card}
              index={i}
              scrollYProgress={scrollYProgress}
            />
          ))}
        </div>

        {/* ── Mobile: simple vertical list ── */}
        <div
          className="card-mobile-list"
          style={{
            display: "none",
            flexDirection: "column",
            gap: "1.5rem",
            padding: "2rem 1.5rem 3rem",
            position: "relative",
            zIndex: 10,
          }}
        >
          {cards.map((card, i) => (
            <div
              key={i}
              style={{
                background: i % 2 === 0 ? "#111111" : "#131313",
                border: "1px solid rgba(212,175,55,0.10)",
                borderRadius: "10px",
                padding: "2rem",
                position: "relative",
              }}
            >
              <div style={{ fontFamily: "var(--app-font-sans)", fontSize: "0.62rem", letterSpacing: "0.25em", color: "rgba(212,175,55,0.32)", marginBottom: "1.25rem" }}>{card.num}</div>
              <h3 style={{ fontFamily: "var(--app-font-serif)", fontSize: "2rem", fontWeight: 900, lineHeight: 1.0, textTransform: "uppercase", color: card.accent, whiteSpace: "pre-line", marginBottom: "1rem" }}>{card.headline}</h3>
              <div style={{ fontFamily: "var(--app-font-sans)", fontSize: "0.6rem", letterSpacing: "0.24em", textTransform: "uppercase", color: "rgba(212,175,55,0.4)", marginBottom: "1rem" }}>{card.sub}</div>
              <p style={{ fontFamily: "var(--app-font-sans)", fontSize: "0.88rem", lineHeight: 1.85, color: "rgba(253,253,253,0.45)", margin: 0 }}>{card.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
