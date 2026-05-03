import { motion } from "framer-motion";

/* ─── Items that scroll in the marquee ─────────────────────────
   Text-based editorial tags — tools, platforms, disciplines.
   Duplicate the array inside the track for a seamless loop.   */
const ITEMS = [
  { label: "React & Next.js" },
  { label: "WebGL / Three.js" },
  { label: "Framer Motion" },
  { label: "GSAP" },
  { label: "Spline 3D" },
  { label: "Blender" },
  { label: "Unreal Engine" },
  { label: "After Effects" },
  { label: "Brand Identity" },
  { label: "Game Development" },
  { label: "Cinematic Film" },
  { label: "Edge Deployment" },
];

/* Inline longhorn SVG — minimal line-art style */
function LonghornIcon() {
  return (
    <svg
      width="28"
      height="18"
      viewBox="0 0 56 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      style={{ display: "block", flexShrink: 0 }}
    >
      {/* Head / snout */}
      <ellipse cx="28" cy="22" rx="10" ry="7" stroke="currentColor" strokeWidth="1.6" fill="none" />
      {/* Left horn — sweeps up and out */}
      <path
        d="M19 17 C14 10, 4 8, 2 2"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        fill="none"
      />
      {/* Left horn tip flick */}
      <path d="M2 2 C3 5, 6 6, 8 7" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" fill="none" />
      {/* Right horn — mirrors */}
      <path
        d="M37 17 C42 10, 52 8, 54 2"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        fill="none"
      />
      <path d="M54 2 C53 5, 50 6, 48 7" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" fill="none" />
      {/* Nose / nostrils */}
      <circle cx="24" cy="24" r="1.2" fill="currentColor" />
      <circle cx="32" cy="24" r="1.2" fill="currentColor" />
    </svg>
  );
}

/* Texas-Based badge — pill with longhorn + text */
function TexasBadge() {
  return (
    <div
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: "0.55rem",
        border: "1px solid rgba(17,24,39,0.22)",
        borderRadius: "999px",
        padding: "0.45rem 1rem 0.45rem 0.75rem",
        flexShrink: 0,
        color: "#374151",
        background: "rgba(255,255,255,0.6)",
        backdropFilter: "blur(4px)",
      }}
    >
      <LonghornIcon />
      <span
        style={{
          fontFamily: "var(--app-font-sans)",
          fontSize: "0.7rem",
          fontWeight: 600,
          letterSpacing: "0.16em",
          textTransform: "uppercase",
          whiteSpace: "nowrap",
        }}
      >
        Texas Based
      </span>
    </div>
  );
}

/* Single marquee item */
function Tag({ label }: { label: string }) {
  return (
    <div
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: "0.9rem",
        flexShrink: 0,
        userSelect: "none",
      }}
    >
      {/* Dot separator */}
      <span
        style={{
          width: "4px",
          height: "4px",
          borderRadius: "50%",
          background: "#D4AF37",
          flexShrink: 0,
          opacity: 0.6,
        }}
      />
      <span
        style={{
          fontFamily: "var(--app-font-serif)",
          fontSize: "clamp(0.85rem, 1.2vw, 1rem)",
          fontWeight: 500,
          fontStyle: "italic",
          color: "#374151",
          whiteSpace: "nowrap",
          letterSpacing: "0.01em",
          transition: "color 0.2s",
        }}
        className="marquee-tag"
      >
        {label}
      </span>
    </div>
  );
}

export default function MarqueeSection() {
  /* Duplicate items so the loop is seamless — track is 200% wide,
     we animate from 0 → -50% which moves exactly one copy's worth. */
  const doubled = [...ITEMS, ...ITEMS];

  return (
    <section
      style={{
        position: "relative",
        background: "#F7F9FC",
        borderTop: "1px solid rgba(17,24,39,0.07)",
        borderBottom: "1px solid rgba(17,24,39,0.07)",
        padding: "1.4rem 0",
        overflow: "hidden",
      }}
    >
      <style>{`
        .marquee-tag:hover { color: #111827 !important; }
      `}</style>

      {/* ── Left gradient fade ── */}
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          bottom: 0,
          width: "clamp(80px, 12vw, 160px)",
          background: "linear-gradient(to right, #F7F9FC 0%, transparent 100%)",
          zIndex: 2,
          pointerEvents: "none",
        }}
      />

      {/* ── Right gradient fade ── */}
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          top: 0,
          right: 0,
          bottom: 0,
          width: "clamp(80px, 12vw, 160px)",
          background: "linear-gradient(to left, #F7F9FC 0%, transparent 100%)",
          zIndex: 2,
          pointerEvents: "none",
        }}
      />

      {/* ── Scrolling track ── */}
      <div style={{ overflow: "hidden" }}>
        <motion.div
          animate={{ x: ["0%", "-50%"] }}
          transition={{
            duration: 32,
            ease: "linear",
            repeat: Infinity,
          }}
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "3.5rem",            /* 4rem+ gap between items as specified */
            paddingLeft: "3.5rem",
            willChange: "transform",
          }}
        >
          {/* Texas badge fixed at front of the first copy */}
          <TexasBadge />

          {doubled.map((item, i) => (
            <Tag key={`${item.label}-${i}`} label={item.label} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
