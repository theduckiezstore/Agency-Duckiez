import { useEffect, useRef, useState, useCallback, Suspense, lazy } from "react";
import { motion } from "framer-motion";
import gsap from "gsap";
import ProjectInitializationPortal from "./ProjectInitializationPortal";
import SplineErrorBoundary from "./SplineErrorBoundary";

const Spline = lazy(() => import("@splinetool/react-spline"));

/* ─── Hero background ─────────────────────────────────────────────
   Soft blue-grey gradient — shows under the Spline robot.
   When a video background is added to LAYER 0, this becomes the
   fallback for browsers that block autoplay.                      */
const HERO_BG = `linear-gradient(160deg, #EEF4FB 0%, #F3F7FC 40%, #F8FAF5 75%, #FAFCF8 100%)`;

const SPRING = { duration: 0.9, ease: [0.22, 1, 0.36, 1] as const };

export default function HeroSection() {
  const [portalOpen, setPortalOpen] = useState(false);

  /* DOM refs */
  const sectionRef    = useRef<HTMLDivElement>(null);
  const splineWrapRef = useRef<HTMLDivElement>(null);
  const splineRafRef  = useRef<number | null>(null);
  const subRef        = useRef<HTMLParagraphElement>(null);
  const ctaRef        = useRef<HTMLDivElement>(null);
  const scrollRef     = useRef<HTMLDivElement>(null);

  /* ── Spline: One-Shot Safety Launch ──────────────────────────── */
  const splineAppRef   = useRef<any>(null);
  const zoomedInRef    = useRef(true);
  const safetyTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const triggerZoomOut = useCallback(() => {
    const app = splineAppRef.current;
    if (!app) return;
    try {
      app.emitEvent("mouseDown", "Zoom Out");
      app.emitEvent("start",     "ZoomOut");
      app.emitEvent("mouseDown", "zoom-out");
    } catch (_) {}
    zoomedInRef.current = false;
  }, []);

  /* Fire zoom-out immediately + 3 s safety fallback */
  useEffect(() => {
    triggerZoomOut();
    safetyTimerRef.current = setTimeout(() => {
      if (zoomedInRef.current) triggerZoomOut();
      safetyTimerRef.current = null;
    }, 3000);
    return () => {
      if (safetyTimerRef.current) clearTimeout(safetyTimerRef.current);
    };
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  /* ── Cursor parallax on the Spline scene ─────────────────────── */
  useEffect(() => {
    const section = sectionRef.current;
    const wrap    = splineWrapRef.current;
    if (!section || !wrap) return;

    const target  = { x: 0, y: 0 };
    const current = { x: 0, y: 0 };
    let active    = false;

    const animate = () => {
      current.x += (target.x - current.x) * 0.06;
      current.y += (target.y - current.y) * 0.06;
      wrap.style.transform = `translate3d(${current.x}px, ${current.y}px, 0) scale(1.04)`;
      if (Math.abs(target.x - current.x) < 0.05 && Math.abs(target.y - current.y) < 0.05) {
        active = false; splineRafRef.current = null; return;
      }
      splineRafRef.current = requestAnimationFrame(animate);
    };

    const onMove = (e: MouseEvent) => {
      const rect = section.getBoundingClientRect();
      if (e.clientX < rect.left || e.clientX > rect.right || e.clientY < rect.top || e.clientY > rect.bottom) return;
      target.x = -((e.clientX - rect.left)  / rect.width  - 0.5) * 24;
      target.y = -((e.clientY - rect.top)   / rect.height - 0.5) * 18;
      if (!active) { active = true; splineRafRef.current = requestAnimationFrame(animate); }
    };
    const onLeave = () => {
      target.x = 0; target.y = 0;
      if (!active) { active = true; splineRafRef.current = requestAnimationFrame(animate); }
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    section.addEventListener("mouseleave", onLeave);
    return () => {
      window.removeEventListener("mousemove", onMove);
      section.removeEventListener("mouseleave", onLeave);
      if (splineRafRef.current) cancelAnimationFrame(splineRafRef.current);
    };
  }, []);

  /* ── GSAP entrance for sub + CTA + scroll hint ── */
  useEffect(() => {
    const tl = gsap.timeline({ delay: 0.6 });
    tl.fromTo(subRef.current,   { y: 24, opacity: 0 }, { y: 0, opacity: 1, duration: 0.75, ease: "power2.out" })
      .fromTo(ctaRef.current,   { y: 18, opacity: 0 }, { y: 0, opacity: 1, duration: 0.65, ease: "power2.out" }, "-=0.4")
      .fromTo(scrollRef.current,{ opacity: 0 },         { opacity: 1, duration: 1 }, "-=0.2");
  }, []);

  return (
    <>
      <ProjectInitializationPortal isOpen={portalOpen} onClose={() => setPortalOpen(false)} />

      <section
        ref={sectionRef}
        style={{
          position: "relative",
          overflow: "hidden",
          minHeight: "calc(100vh - 64px)",
          marginTop: "64px",
          background: "#8BB8D4",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          textAlign: "center",
          paddingTop:    "clamp(4rem, 10vw, 7rem)",
          paddingBottom: "clamp(5rem, 12vw, 9rem)",
          paddingLeft:   "clamp(1.5rem, 6vw, 4rem)",
          paddingRight:  "clamp(1.5rem, 6vw, 4rem)",
        }}
      >
        {/* ══════════════════════════════════════════════════════════
            LAYER 0 — VIDEO SLOT  (z-index: 0)
            ─────────────────────────────────────────────────────────
            Drop a <video> tag inside this div whenever you're ready.
            The Spline robot (Layer 1) will sit on top of it.
            Example:
              <video autoPlay muted loop playsInline
                style={{ width:"100%", height:"100%", objectFit:"cover" }}
                src="/hero-bg.mp4" />
        ══════════════════════════════════════════════════════════ */}
        <div
          id="hero-video-slot"
          aria-hidden="true"
          style={{
            position: "absolute",
            inset: 0,
            zIndex: 0,
          }}
        >
          <img
            src="/hero-bg.jpg"
            alt=""
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              objectPosition: "center 30%",
              display: "block",
            }}
          />
        </div>

        {/* ══════════════════════════════════════════════════════════
            LAYER 1 — SPLINE ROBOT  (z-index: 1)
            ─────────────────────────────────────────────────────────
            Full-viewport, transparent background. Cursor parallax
            is applied to this wrapper's transform only — it does
            NOT touch anything on Layer 0 or Layer 2+.
        ══════════════════════════════════════════════════════════ */}
        <div
          ref={splineWrapRef}
          aria-hidden="true"
          style={{
            position: "absolute",
            inset: 0,
            zIndex: 1,
            transform: "scale(1.04)",
            willChange: "transform",
          }}
        >
          <SplineErrorBoundary>
            <Suspense fallback={<div style={{ width: "100%", height: "100%" }} />}>
              <Spline
                scene="https://prod.spline.design/znmXDY51P9Wbp6Hu/scene.splinecode"
                style={{ width: "100%", height: "100%" }}
                onLoad={(splineApp: any) => {
                  splineAppRef.current = splineApp;
                  triggerZoomOut();
                }}
              />
            </Suspense>
          </SplineErrorBoundary>
        </div>

        {/* ══════════════════════════════════════════════════════════
            LAYER 2 — GRADIENT VIGNETTE  (z-index: 2)
            ─────────────────────────────────────────────────────────
            Soft centre glow + bottom fade — keeps text readable
            over both the robot AND any future video background.
        ══════════════════════════════════════════════════════════ */}
        <div
          aria-hidden="true"
          style={{
            position: "absolute",
            inset: 0,
            zIndex: 2,
            pointerEvents: "none",
            background: [
              /* Strong white glow at text centre — keeps headline legible */
              "radial-gradient(ellipse 70% 60% at 50% 46%, rgba(255,255,255,0.62) 0%, rgba(255,255,255,0.18) 55%, transparent 80%)",
              /* Bottom fade to page background */
              "linear-gradient(to bottom, rgba(255,255,255,0.08) 0%, rgba(247,249,252,0.72) 88%, #F7F9FC 100%)",
              /* Top fade — navbar transition */
              "linear-gradient(to bottom, rgba(255,255,255,0.30) 0%, transparent 18%)",
            ].join(", "),
          }}
        />

        {/* ══════════════════════════════════════════════════════════
            LAYER 3 — TEXT CONTENT  (z-index: 10)
            ─────────────────────────────────────────────────────────
            Eyebrow pill → Headline → Subheadline → CTAs.
            Positioned above all background layers.
        ══════════════════════════════════════════════════════════ */}
        <div
          style={{
            position: "relative",
            zIndex: 10,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            width: "100%",
          }}
        >
          {/* Eyebrow pill */}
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
              border: "1px solid rgba(212,175,55,0.28)",
              borderRadius: "999px",
              padding: "0.4rem 1.15rem",
              marginBottom: "clamp(1.5rem, 3vw, 2.25rem)",
              boxShadow: "0 2px 16px rgba(0,0,0,0.06)",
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

          {/* Headline */}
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
            <em style={{ fontStyle: "italic", fontWeight: 800, color: "#2D6A4F" }}>
              Defy Gravity.
            </em>
          </motion.h1>

          {/* Subheadline */}
          <p
            ref={subRef}
            style={{
              fontFamily: "var(--app-font-sans)",
              fontSize: "clamp(0.95rem, 1.5vw, 1.1rem)",
              fontWeight: 400,
              lineHeight: 1.85,
              color: "#4B5563",
              maxWidth: "52ch",
              margin: "clamp(1.5rem, 3vw, 2.25rem) auto 0",
              opacity: 0,
            }}
          >
            We architect 3D-accelerated digital assets — cinematic, performant,
            and built to turn every visitor into a long-term partner.
          </p>

          {/* CTA row */}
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
                boxShadow: "0 4px 20px rgba(17,24,39,0.22)",
                transition: "background 0.18s, box-shadow 0.18s, transform 0.18s",
                letterSpacing: "0.02em",
              }}
              onMouseEnter={(e) => {
                const el = e.currentTarget as HTMLAnchorElement;
                el.style.background = "#1f2937";
                el.style.boxShadow = "0 8px 32px rgba(17,24,39,0.30)";
                el.style.transform = "translateY(-2px)";
              }}
              onMouseLeave={(e) => {
                const el = e.currentTarget as HTMLAnchorElement;
                el.style.background = "#111827";
                el.style.boxShadow = "0 4px 20px rgba(17,24,39,0.22)";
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

            {/* Secondary — glass */}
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
                boxShadow: "0 2px 12px rgba(0,0,0,0.06)",
                transition: "background 0.18s, box-shadow 0.18s, transform 0.18s",
                letterSpacing: "0.02em",
              }}
              onMouseEnter={(e) => {
                const el = e.currentTarget as HTMLButtonElement;
                el.style.background = "rgba(255,255,255,0.92)";
                el.style.boxShadow = "0 6px 24px rgba(0,0,0,0.1)";
                el.style.transform = "translateY(-2px)";
              }}
              onMouseLeave={(e) => {
                const el = e.currentTarget as HTMLButtonElement;
                el.style.background = "rgba(255,255,255,0.65)";
                el.style.boxShadow = "0 2px 12px rgba(0,0,0,0.06)";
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
        </div>

        {/* ── Trust bar (Layer 3, bottom of section) ── */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.1 }}
          style={{
            position: "absolute",
            bottom: "clamp(1.5rem, 3vw, 2.5rem)",
            left: 0,
            right: 0,
            zIndex: 10,
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            gap: "clamp(1.5rem, 4vw, 3.5rem)",
            pointerEvents: "none",
          }}
        >
          {[
            { value: "50+", label: "Projects" },
            { value: "4yr", label: "Experience" },
            { value: "10M+", label: "Reach" },
          ].map((item) => (
            <div
              key={item.label}
              style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "0.15rem" }}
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

        {/* ── Scroll hint (Layer 3) ── */}
        <div
          ref={scrollRef}
          style={{
            position: "absolute",
            bottom: "clamp(1.5rem, 3vw, 2.5rem)",
            right: "clamp(1.5rem, 4vw, 3rem)",
            zIndex: 10,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: "0.5rem",
            color: "rgba(107,114,128,0.5)",
            opacity: 0,
            pointerEvents: "none",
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
