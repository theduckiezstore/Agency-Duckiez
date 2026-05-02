import { motion } from "framer-motion";

/* ─────────────────────────────────────────────────────────────────
   RobotThinking — minimalist SVG robot head + thought bubble.
   Monochromatic, thin-stroke, "quiet luxury" aesthetic.
   Framer Motion staggered reveal after hero entrance settles.
───────────────────────────────────────────────────────────────── */
export default function RobotThinking() {
  const stroke = "rgba(17,24,39,0.28)";
  const sw = 1.4;

  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 1.6, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
      style={{
        position: "absolute",
        bottom: "clamp(4rem, 8vw, 6.5rem)",
        right: "clamp(2rem, 8vw, 7rem)",
        pointerEvents: "none",
        zIndex: 12,
      }}
    >
      <svg
        width="210"
        height="230"
        viewBox="0 0 210 230"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* ── Thought bubble tail: three ascending circles ── */}
        <motion.g
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 2.0, duration: 0.38, ease: "backOut" }}
          style={{ transformOrigin: "118px 168px" }}
        >
          <circle cx="118" cy="168" r="3.5" stroke={stroke} strokeWidth={sw} />
        </motion.g>

        <motion.g
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 2.22, duration: 0.38, ease: "backOut" }}
          style={{ transformOrigin: "130px 155px" }}
        >
          <circle cx="130" cy="155" r="5" stroke={stroke} strokeWidth={sw} />
        </motion.g>

        <motion.g
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 2.44, duration: 0.38, ease: "backOut" }}
          style={{ transformOrigin: "145px 140px" }}
        >
          <circle cx="145" cy="140" r="7" stroke={stroke} strokeWidth={sw} />
        </motion.g>

        {/* ── Main thought bubble ── */}
        <motion.g
          initial={{ opacity: 0, scale: 0.82 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 2.72, duration: 0.52, ease: "backOut" }}
          style={{ transformOrigin: "155px 68px" }}
        >
          <rect
            x="62"
            y="8"
            width="144"
            height="70"
            rx="16"
            fill="rgba(255,255,255,0.72)"
            stroke={stroke}
            strokeWidth={sw}
            style={{ backdropFilter: "blur(6px)" }}
          />
        </motion.g>

        {/* ── Bubble text — stagger in last ── */}
        <motion.g
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 3.05, duration: 0.55 }}
        >
          <text
            x="134"
            y="34"
            textAnchor="middle"
            fontFamily="Inter, ui-sans-serif, sans-serif"
            fontSize="10"
            fill="rgba(17,24,39,0.62)"
            letterSpacing="0.02em"
          >
            What can we
          </text>
          <text
            x="134"
            y="49"
            textAnchor="middle"
            fontFamily="Inter, ui-sans-serif, sans-serif"
            fontSize="10"
            fill="rgba(17,24,39,0.62)"
            letterSpacing="0.02em"
          >
            build for you?
          </text>
          <text
            x="134"
            y="66"
            textAnchor="middle"
            fontFamily="'Playfair Display', Georgia, serif"
            fontSize="9.5"
            fontStyle="italic"
            fill="rgba(17,24,39,0.42)"
            letterSpacing="0.01em"
          >
            Let's architect something great.
          </text>
        </motion.g>

        {/* ── Robot head ── */}
        {/* Antenna stem */}
        <line x1="80" y1="104" x2="80" y2="84" stroke={stroke} strokeWidth={sw} strokeLinecap="round" />
        {/* Antenna tip circle */}
        <circle cx="80" cy="80" r="4.5" stroke={stroke} strokeWidth={sw} />

        {/* Head rectangle */}
        <rect x="44" y="104" width="72" height="64" rx="9" stroke={stroke} strokeWidth={sw} />

        {/* Left eye */}
        <rect x="55" y="120" width="18" height="13" rx="3.5" stroke={stroke} strokeWidth={sw} />
        {/* Left eye pupil */}
        <circle cx="64" cy="126.5" r="3" fill="rgba(17,24,39,0.2)" />

        {/* Right eye */}
        <rect x="87" y="120" width="18" height="13" rx="3.5" stroke={stroke} strokeWidth={sw} />
        {/* Right eye pupil */}
        <circle cx="96" cy="126.5" r="3" fill="rgba(17,24,39,0.2)" />

        {/* Mouth — calm flat line */}
        <path
          d="M 63 149 Q 80 153 97 149"
          stroke={stroke}
          strokeWidth={sw}
          strokeLinecap="round"
          fill="none"
        />

        {/* Neck */}
        <line x1="72" y1="168" x2="72" y2="182" stroke={stroke} strokeWidth={sw} strokeLinecap="round" />
        <line x1="88" y1="168" x2="88" y2="182" stroke={stroke} strokeWidth={sw} strokeLinecap="round" />

        {/* Body (top stub) */}
        <rect x="52" y="182" width="56" height="34" rx="8" stroke={stroke} strokeWidth={sw} />
        {/* Chest detail line */}
        <line x1="64" y1="195" x2="96" y2="195" stroke={stroke} strokeWidth="0.9" strokeLinecap="round" />
        <line x1="72" y1="203" x2="88" y2="203" stroke={stroke} strokeWidth="0.9" strokeLinecap="round" />
      </svg>
    </motion.div>
  );
}
