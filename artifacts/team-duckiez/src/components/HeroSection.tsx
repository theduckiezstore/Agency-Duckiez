import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import gsap from "gsap";
import ProjectInitializationPortal from "./ProjectInitializationPortal";

/* ─── Hero background ─────────────────────────────────────────────
   Soft blue-grey → warm white. Clean, airy, professional.         */
const HERO_BG = `linear-gradient(160deg, #EEF4FB 0%, #F3F7FC 40%, #F8FAF5 75%, #FAFCF8 100%)`;

const SPRING = { duration: 0.9, ease: [0.22, 1, 0.36, 1] as const };

export default function HeroSection() {
  const [portalOpen, setPortalOpen] = useState(false);

  const subRef      = useRef<HTMLParagraphElement>(null);
  const ctaRef      = useRef<HTMLDivElement>(null);
  const scrollRef   = useRef<HTMLDivElement>(null);

  /* ── GSAP entrance for sub + CTA + scroll hint ── */
  useEffect(() => {
    const tl = gsap.timeline({ delay: 0.55 });
    tl.fromTo(subRef.current,    { y: 24, opacity: 0 }, { y: 0, opacity: 1, duration: 0.75, ease: "power2.out" })
      .fromTo(ctaRef.current,    { y: 18, opacity: 0 }, { y: 0, opacity: 1, duration: 0.65, ease: "power2.out" }, "-=0.4")
      .fromTo(scrollRef.current, { opacity: 0 },        { opacity: 1, duration: 1 }, "-=0.2");
  }, []);

  return (
    <>
      <ProjectInitializationPortal isOpen={portalOpen} onClose={() => setPortalOpen(false)} />

      <section
        style={{
          minHeight: "calc(100vh - 64px)",
          marginTop: "64px",
          background: HERO_BG,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          textAlign: "center",
          paddingTop:    "clamp(4rem, 10vw, 7rem)",
          paddingBottom: "clamp(5rem, 12vw, 9rem)",
          paddingLeft:   "clamp(1.5rem, 6vw, 4rem)",
          paddingRight:  "clamp(1.5rem, 6vw, 4rem)",
          position: "relative",
          overflow: "hidden",
        }}
      >
        {/* Subtle radial bloom — adds depth without drama */}
        <div
          aria-hidden="true"
          style={{
            position: "absolute",
            inset: 0,
            background: "radial-gradient(ellipse 70% 55% at 50% 45%, rgba(212,175,55,0.06) 0%, transparent 72%)",
            pointerEvents: "none",
          }}
        />

        {/* ── Social-proof / eyebrow pill ── */}
        <motion.div
          initial={{ opacity: 0, y: -16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "0.45rem",
            background: "rgba(255,255,255,0.75)",
            backdropFilter: "blur(12px)",
            WebkitBackdropFilter: "blur(12px)",
            border: "1px solid rgba(212,175,55,0.25)",
            borderRadius: "999px",
            padding: "0.4rem 1.15rem",
            marginBottom: "clamp(1.5rem, 3vw, 2.25rem)",
            boxShadow: "0 2px 16px rgba(0,0,0,0.05)",
          }}
        >
          <span style={{ fontSize: "0.68rem", color: "#D4AF37" }}>✦</span>
          <span
            style={{
              fontFamily: "var(--app-font-sans)",
              fontSize: "0.72rem",
              fontWeight: 600,
              letterSpacing: "0.06em",
              color: "#374151",
            }}
          >
            Luxury Digital Studio — We Build Digital Assets
          </span>
        </motion.div>

        {/* ── Headline ── */}
        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ ...SPRING, delay: 0.15 }}
          style={{
            fontFamily: "var(--app-font-serif)",
            fontSize: "clamp(2.6rem, 6.5vw, 6rem)",
            fontWeight: 900,
            lineHeight: 1.05,
            letterSpacing: "-0.025em",
            color: "#111827",
            maxWidth: "18ch",
            margin: "0 auto",
          }}
        >
          Websites That{" "}
          <em
            style={{
              fontStyle: "italic",
              fontWeight: 800,
              color: "#2D6A4F",
            }}
          >
            Defy Gravity.
          </em>
        </motion.h1>

        {/* ── Sub-headline ── */}
        <p
          ref={subRef}
          style={{
            fontFamily: "var(--app-font-sans)",
            fontSize: "clamp(0.95rem, 1.5vw, 1.1rem)",
            fontWeight: 400,
            lineHeight: 1.85,
            color: "#6B7280",
            maxWidth: "52ch",
            margin: "clamp(1.5rem, 3vw, 2.25rem) auto 0",
            opacity: 0,
          }}
        >
          We architect 3D-accelerated digital assets — cinematic, performant,
          and built to turn every visitor into a long-term partner.
        </p>

        {/* ── CTA row ── */}
        <div
          ref={ctaRef}
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: "0.85rem",
            justifyContent: "center",
            alignItems: "center",
            marginTop: "clamp(2rem, 4vw, 3rem)",
            opacity: 0,
          }}
        >
          {/* Primary — solid dark */}
          <a
            href="mailto:theduckiezstore@gmail.com"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "0.5rem",
              fontFamily: "var(--app-font-sans)",
              fontSize: "0.875rem",
              fontWeight: 600,
              color: "#ffffff",
              background: "#111827",
              borderRadius: "999px",
              padding: "0.9rem 2.1rem",
              textDecoration: "none",
              boxShadow: "0 4px 20px rgba(17,24,39,0.2)",
              transition: "background 0.18s, box-shadow 0.18s, transform 0.18s",
              letterSpacing: "0.02em",
            }}
            onMouseEnter={(e) => {
              const el = e.currentTarget as HTMLAnchorElement;
              el.style.background = "#1f2937";
              el.style.boxShadow = "0 8px 32px rgba(17,24,39,0.28)";
              el.style.transform = "translateY(-2px)";
            }}
            onMouseLeave={(e) => {
              const el = e.currentTarget as HTMLAnchorElement;
              el.style.background = "#111827";
              el.style.boxShadow = "0 4px 20px rgba(17,24,39,0.2)";
              el.style.transform = "translateY(0)";
            }}
          >
            Inquiries
            <span
              style={{
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                width: "1.4rem",
                height: "1.4rem",
                background: "rgba(255,255,255,0.15)",
                borderRadius: "50%",
                fontSize: "0.72rem",
              }}
            >
              ↗
            </span>
          </a>

          {/* Secondary — outlined glass */}
          <button
            onClick={() => setPortalOpen(true)}
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "0.5rem",
              fontFamily: "var(--app-font-sans)",
              fontSize: "0.875rem",
              fontWeight: 500,
              color: "#374151",
              background: "rgba(255,255,255,0.65)",
              backdropFilter: "blur(12px)",
              WebkitBackdropFilter: "blur(12px)",
              border: "1.5px solid rgba(17,24,39,0.12)",
              borderRadius: "999px",
              padding: "0.9rem 2.1rem",
              cursor: "pointer",
              boxShadow: "0 2px 12px rgba(0,0,0,0.05)",
              transition: "background 0.18s, box-shadow 0.18s, transform 0.18s",
              letterSpacing: "0.02em",
            }}
            onMouseEnter={(e) => {
              const el = e.currentTarget as HTMLButtonElement;
              el.style.background = "rgba(255,255,255,0.92)";
              el.style.boxShadow = "0 6px 24px rgba(0,0,0,0.09)";
              el.style.transform = "translateY(-2px)";
            }}
            onMouseLeave={(e) => {
              const el = e.currentTarget as HTMLButtonElement;
              el.style.background = "rgba(255,255,255,0.65)";
              el.style.boxShadow = "0 2px 12px rgba(0,0,0,0.05)";
              el.style.transform = "translateY(0)";
            }}
          >
            Start a Project
          </button>

          {/* Ghost link */}
          <a
            href="#projects"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "0.4rem",
              fontFamily: "var(--app-font-sans)",
              fontSize: "0.82rem",
              fontWeight: 500,
              color: "#9CA3AF",
              textDecoration: "none",
              transition: "color 0.18s",
            }}
            onMouseEnter={(e) => { (e.currentTarget as HTMLAnchorElement).style.color = "#374151"; }}
            onMouseLeave={(e) => { (e.currentTarget as HTMLAnchorElement).style.color = "#9CA3AF"; }}
          >
            See Our Work <span style={{ fontSize: "0.75rem" }}>↓</span>
          </a>
        </div>

        {/* ── Trust bar — client badges / micro-stats ── */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.1 }}
          style={{
            position: "absolute",
            bottom: "clamp(1.5rem, 3vw, 2.5rem)",
            left: 0,
            right: 0,
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            gap: "clamp(1.5rem, 4vw, 3.5rem)",
          }}
        >
          {[
            { value: "50+", label: "Projects" },
            { value: "4yr", label: "Experience" },
            { value: "10M+", label: "Reach" },
          ].map((item) => (
            <div
              key={item.label}
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: "0.15rem",
              }}
            >
              <span
                style={{
                  fontFamily: "var(--app-font-serif)",
                  fontSize: "clamp(1.1rem, 2vw, 1.4rem)",
                  fontWeight: 800,
                  color: "#111827",
                  lineHeight: 1,
                }}
              >
                {item.value}
              </span>
              <span
                style={{
                  fontFamily: "var(--app-font-sans)",
                  fontSize: "0.65rem",
                  letterSpacing: "0.16em",
                  textTransform: "uppercase",
                  color: "#9CA3AF",
                }}
              >
                {item.label}
              </span>
            </div>
          ))}
        </motion.div>

        {/* ── Scroll hint ── */}
        <div
          ref={scrollRef}
          style={{
            position: "absolute",
            bottom: "clamp(1.5rem, 3vw, 2.5rem)",
            right: "clamp(1.5rem, 4vw, 3rem)",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: "0.5rem",
            color: "rgba(107,114,128,0.5)",
            opacity: 0,
          }}
        >
          <span
            style={{
              fontFamily: "var(--app-font-sans)",
              fontSize: "0.55rem",
              letterSpacing: "0.3em",
              textTransform: "uppercase",
            }}
          >
            Scroll
          </span>
          <div
            style={{
              width: "1px",
              height: "2.5rem",
              background: "linear-gradient(to bottom, rgba(107,114,128,0.45), transparent)",
              animation: "pulse 2s ease-in-out infinite",
            }}
          />
        </div>
      </section>
    </>
  );
}
