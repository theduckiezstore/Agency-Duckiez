import { useEffect, useRef, useState, useCallback } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import ProjectInitializationPortal from "./ProjectInitializationPortal";
import RobotThinking from "./RobotThinking";

gsap.registerPlugin(ScrollTrigger);

/* Hero section background — light, airy, nature-inspired gradient */
const HERO_BG = `linear-gradient(160deg, #c8e8f8 0%, #d6f0ea 30%, #e4f5df 62%, #eef9e8 100%)`;

/* ─────────────────────────────────────────────────────────────────
   SVG TEXT-MASK HEADLINE
   "DEFY GRAVITY" acts as the clipping mask — an animated gradient
   is visible ONLY through the negative space of the letterforms.
   A shimmer sweep (SMIL animateTransform) adds motion depth.
───────────────────────────────────────────────────────────────── */
function DefyGravitySVG() {
  return (
    <svg
      width="100%"
      viewBox="0 0 1200 230"
      preserveAspectRatio="xMidYMid meet"
      aria-label="Defy Gravity"
      style={{ display: "block", overflow: "visible" }}
    >
      <defs>
        {/* Rich, shifting nature-palette gradient */}
        <linearGradient
          id="dg-base"
          gradientUnits="userSpaceOnUse"
          x1="0" y1="0" x2="1200" y2="230"
        >
          <stop offset="0%"   stopColor="#5ba3c9" />
          <stop offset="28%"  stopColor="#3a9b78" />
          <stop offset="58%"  stopColor="#6bbb8a" />
          <stop offset="82%"  stopColor="#a8d8a8" />
          <stop offset="100%" stopColor="#5ba3c9" />
          {/* Slowly drift the colors */}
          <animate
            attributeName="x1"
            values="0;-200;0"
            dur="8s"
            repeatCount="indefinite"
          />
          <animate
            attributeName="x2"
            values="1200;1400;1200"
            dur="8s"
            repeatCount="indefinite"
          />
        </linearGradient>

        {/* Shimmer overlay gradient */}
        <linearGradient id="dg-shimmer" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="480" y2="0">
          <stop offset="0%"   stopColor="rgba(255,255,255,0)"   />
          <stop offset="45%"  stopColor="rgba(255,255,255,0.28)" />
          <stop offset="100%" stopColor="rgba(255,255,255,0)"   />
        </linearGradient>

        {/* The mask: black hides, white reveals → text becomes the "window" */}
        <mask id="dg-mask">
          <rect width="1200" height="230" fill="black" />
          <text
            x="600"
            y="195"
            textAnchor="middle"
            fontFamily="'Playfair Display', Georgia, serif"
            fontSize="188"
            fontWeight="900"
            fontStyle="italic"
            textLength="1168"
            lengthAdjust="spacingAndGlyphs"
            fill="white"
          >
            DEFY GRAVITY
          </text>
        </mask>
      </defs>

      {/* Base gradient — fills the letter shapes */}
      <rect width="1200" height="230" fill="url(#dg-base)" mask="url(#dg-mask)" />

      {/* Sweeping shimmer — travels L→R continuously */}
      <rect x="-480" width="480" height="230" fill="url(#dg-shimmer)" mask="url(#dg-mask)">
        <animateTransform
          attributeName="transform"
          type="translate"
          from="0 0"
          to="1680 0"
          dur="3.2s"
          repeatCount="indefinite"
          calcMode="linear"
        />
      </rect>
    </svg>
  );
}

export default function HeroSection() {
  const [portalOpen, setPortalOpen] = useState(false);
  const sectionRef    = useRef<HTMLDivElement>(null);
  const badgeRef      = useRef<HTMLDivElement>(null);
  const toplineRef    = useRef<HTMLDivElement>(null);
  const maskRef       = useRef<HTMLDivElement>(null);
  const subRef        = useRef<HTMLParagraphElement>(null);
  const ctaRef        = useRef<HTMLDivElement>(null);
  const scrollHintRef = useRef<HTMLDivElement>(null);
  const magnetBtnRef  = useRef<HTMLAnchorElement>(null);
  const magnetRafRef  = useRef<number | null>(null);

  /* GSAP entrance + scroll parallax on the mask headline */
  useEffect(() => {
    const tl = gsap.timeline({ delay: 0.3 });
    tl.fromTo(badgeRef.current,   { y: -16, opacity: 0 }, { y: 0, opacity: 1, duration: 0.7, ease: "power2.out" })
      .fromTo(toplineRef.current, { y: 32, opacity: 0 },  { y: 0, opacity: 1, duration: 0.8, ease: "power3.out" }, "-=0.35")
      .fromTo(maskRef.current,    { y: 50, opacity: 0 },  { y: 0, opacity: 1, duration: 1.0, ease: "power3.out" }, "-=0.5")
      .fromTo(subRef.current,     { y: 28, opacity: 0 },  { y: 0, opacity: 1, duration: 0.75, ease: "power2.out" }, "-=0.45")
      .fromTo(ctaRef.current,     { y: 20, opacity: 0 },  { y: 0, opacity: 1, duration: 0.7, ease: "power2.out" }, "-=0.38")
      .fromTo(scrollHintRef.current, { opacity: 0 },      { opacity: 1, duration: 1 }, "-=0.2");

    /* Subtle upward scroll parallax on the SVG headline */
    gsap.to(maskRef.current, {
      scrollTrigger: {
        trigger: sectionRef.current,
        start: "top top",
        end: "bottom top",
        scrub: true,
      },
      yPercent: -14,
      ease: "none",
    });
  }, []);

  /* Magnetic pull on the Inquiries CTA */
  const handleMagnetMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    const btn = magnetBtnRef.current;
    if (!btn) return;
    if (magnetRafRef.current) cancelAnimationFrame(magnetRafRef.current);
    magnetRafRef.current = requestAnimationFrame(() => {
      const rect   = btn.getBoundingClientRect();
      const cx     = rect.left + rect.width  / 2;
      const cy     = rect.top  + rect.height / 2;
      const dx     = e.clientX - cx;
      const dy     = e.clientY - cy;
      const dist   = Math.sqrt(dx * dx + dy * dy);
      const radius = 80;
      if (dist < radius) {
        const pull = 1 - dist / radius;
        btn.style.transform = `translate(${dx * pull * 0.36}px, ${dy * pull * 0.36}px)`;
      }
    });
  }, []);

  const handleMagnetLeave = useCallback(() => {
    const btn = magnetBtnRef.current;
    if (!btn) return;
    btn.style.transition = "transform 0.4s cubic-bezier(0.34,1.4,0.64,1)";
    btn.style.transform  = "translate(0,0)";
    setTimeout(() => { if (btn) btn.style.transition = ""; }, 400);
  }, []);

  return (
    <>
      <ProjectInitializationPortal isOpen={portalOpen} onClose={() => setPortalOpen(false)} />

      <section
        ref={sectionRef}
        className="relative w-full overflow-hidden"
        style={{
          minHeight: "calc(100vh - 64px)",
          marginTop: "64px",
          background: HERO_BG,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          paddingTop: "clamp(3.5rem, 8vw, 6rem)",
          paddingBottom: "clamp(5rem, 10vw, 8rem)",
          paddingLeft: "clamp(1.5rem, 5vw, 4rem)",
          paddingRight: "clamp(1.5rem, 5vw, 4rem)",
        }}
      >
        {/* Soft centre vignette — adds depth without darkening */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "radial-gradient(ellipse 75% 55% at 50% 48%, rgba(255,255,255,0.22) 0%, transparent 72%)",
          }}
        />

        {/* ── Floating robot in the bottom-right corner ── */}
        <RobotThinking />

        {/* ── Main content column ── */}
        <div
          className="relative z-10 pointer-events-none"
          style={{
            width: "100%",
            maxWidth: "960px",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            textAlign: "center",
          }}
        >
          {/* Glass badge */}
          <div
            ref={badgeRef}
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "0.45rem",
              background: "rgba(255,255,255,0.62)",
              backdropFilter: "blur(14px)",
              WebkitBackdropFilter: "blur(14px)",
              border: "1px solid rgba(255,255,255,0.72)",
              borderRadius: "999px",
              padding: "0.4rem 1.15rem",
              marginBottom: "clamp(1.5rem, 3vw, 2.25rem)",
              boxShadow: "0 2px 18px rgba(0,0,0,0.06)",
            }}
          >
            <span style={{ fontSize: "0.7rem", color: "#D4AF37" }}>✦</span>
            <span
              style={{
                fontFamily: "var(--app-font-sans)",
                fontSize: "0.72rem",
                fontWeight: 500,
                color: "#374151",
                letterSpacing: "0.04em",
              }}
            >
              Luxury Digital Studio — We Build Digital Assets
            </span>
          </div>

          {/* "Websites That" — conventional text line above the mask */}
          <div
            ref={toplineRef}
            style={{ marginBottom: "clamp(0.25rem, 1vw, 0.5rem)", width: "100%" }}
          >
            <span
              style={{
                fontFamily: "var(--app-font-serif)",
                fontSize: "clamp(2rem, 5.5vw, 4.5rem)",
                fontWeight: 800,
                lineHeight: 1.08,
                color: "#111827",
                letterSpacing: "-0.02em",
              }}
            >
              Websites That
            </span>
          </div>

          {/* ── SVG text-mask "DEFY GRAVITY" headline ── */}
          <div
            ref={maskRef}
            style={{
              width: "100%",
              maxWidth: "100%",
              marginBottom: "clamp(1.75rem, 3.5vw, 2.75rem)",
            }}
          >
            <DefyGravitySVG />
          </div>

          {/* Subheadline */}
          <p
            ref={subRef}
            style={{
              fontFamily: "var(--app-font-sans)",
              fontSize: "clamp(0.92rem, 1.4vw, 1.06rem)",
              fontWeight: 400,
              lineHeight: 1.82,
              color: "#4b5563",
              maxWidth: "50ch",
              marginBottom: "clamp(2.5rem, 5vw, 3.5rem)",
            }}
          >
            We architect 3D-accelerated digital assets — cinematic, performant,
            and built to turn every visitor into a long-term partner.
          </p>

          {/* CTA row */}
          <div
            ref={ctaRef}
            className="pointer-events-auto"
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: "0.85rem",
              justifyContent: "center",
              alignItems: "center",
            }}
            onMouseMove={handleMagnetMove}
            onMouseLeave={handleMagnetLeave}
          >
            {/* Primary — solid dark "Inquiries" */}
            <a
              ref={magnetBtnRef}
              href="mailto:theduckiezstore@gmail.com"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "0.55rem",
                fontFamily: "var(--app-font-sans)",
                fontSize: "0.85rem",
                fontWeight: 600,
                color: "#ffffff",
                background: "#111827",
                border: "1px solid #111827",
                borderRadius: "999px",
                padding: "0.85rem 2rem",
                textDecoration: "none",
                boxShadow: "0 4px 22px rgba(17,24,39,0.22)",
                transition: "background 0.18s, box-shadow 0.18s",
                willChange: "transform",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLAnchorElement).style.background  = "#1f2937";
                (e.currentTarget as HTMLAnchorElement).style.boxShadow   = "0 8px 32px rgba(17,24,39,0.32)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLAnchorElement).style.background  = "#111827";
                (e.currentTarget as HTMLAnchorElement).style.boxShadow   = "0 4px 22px rgba(17,24,39,0.22)";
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
                  background: "rgba(255,255,255,0.14)",
                  borderRadius: "50%",
                  fontSize: "0.75rem",
                }}
              >
                ↗
              </span>
            </a>

            {/* Secondary — glassmorphism "Start a Project" */}
            <button
              onClick={() => setPortalOpen(true)}
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "0.5rem",
                fontFamily: "var(--app-font-sans)",
                fontSize: "0.85rem",
                fontWeight: 500,
                color: "#111827",
                background: "rgba(255,255,255,0.48)",
                backdropFilter: "blur(12px)",
                WebkitBackdropFilter: "blur(12px)",
                border: "1px solid rgba(255,255,255,0.72)",
                borderRadius: "999px",
                padding: "0.85rem 2rem",
                cursor: "pointer",
                boxShadow: "0 4px 16px rgba(0,0,0,0.08)",
                transition: "background 0.18s, box-shadow 0.18s",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLButtonElement).style.background = "rgba(255,255,255,0.74)";
                (e.currentTarget as HTMLButtonElement).style.boxShadow  = "0 6px 24px rgba(0,0,0,0.12)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLButtonElement).style.background = "rgba(255,255,255,0.48)";
                (e.currentTarget as HTMLButtonElement).style.boxShadow  = "0 4px 16px rgba(0,0,0,0.08)";
              }}
            >
              Start a Project
            </button>

            {/* Tertiary — ghost link */}
            <a
              href="#projects"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "0.4rem",
                fontFamily: "var(--app-font-sans)",
                fontSize: "0.82rem",
                fontWeight: 500,
                color: "#374151",
                textDecoration: "none",
                transition: "color 0.18s",
              }}
              onMouseEnter={(e) => { (e.currentTarget as HTMLAnchorElement).style.color = "#111827"; }}
              onMouseLeave={(e) => { (e.currentTarget as HTMLAnchorElement).style.color = "#374151"; }}
            >
              See Our Work <span style={{ fontSize: "0.75rem" }}>↓</span>
            </a>
          </div>
        </div>

        {/* Scroll hint */}
        <div
          ref={scrollHintRef}
          className="absolute bottom-5 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 pointer-events-none"
          style={{ color: "rgba(55,65,81,0.32)" }}
        >
          <span
            style={{
              fontFamily: "var(--app-font-sans)",
              fontSize: "0.58rem",
              letterSpacing: "0.32em",
              textTransform: "uppercase",
            }}
          >
            Scroll
          </span>
          <div
            style={{
              width: "1px",
              height: "2.75rem",
              background: "linear-gradient(to bottom, rgba(55,65,81,0.38), transparent)",
              animation: "pulse 2s ease-in-out infinite",
            }}
          />
        </div>
      </section>
    </>
  );
}
