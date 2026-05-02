import { useEffect, useRef, useState, useCallback, Suspense, lazy } from "react";
import { motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import ProjectInitializationPortal from "./ProjectInitializationPortal";
import SplineErrorBoundary from "./SplineErrorBoundary";

const Spline = lazy(() => import("@splinetool/react-spline"));

gsap.registerPlugin(ScrollTrigger);

/* ─── Hero background ─────────────────────────────────────────────
   Sky blue → soft mint → pale sage. Spline overlays this when live;
   gradient is the fallback in sandbox (no WebGL).               */
const HERO_BG = `linear-gradient(160deg, #c8e8f8 0%, #d6f0ea 30%, #e4f5df 62%, #eef9e8 100%)`;

/* Shared headline style */
const HEADLINE_STYLE: React.CSSProperties = {
  fontFamily: "var(--app-font-serif)",
  fontSize: "clamp(2rem, 4.8vw, 5.5rem)",
  fontWeight: 900,
  lineHeight: 0.92,
  letterSpacing: "-0.025em",
  margin: 0,
};

const SPRING = { duration: 1, ease: [0.22, 1, 0.36, 1] as const };

export default function HeroSection() {
  const [portalOpen, setPortalOpen] = useState(false);

  /* DOM refs */
  const sectionRef    = useRef<HTMLDivElement>(null);
  const splineWrapRef = useRef<HTMLDivElement>(null);
  const splineRafRef  = useRef<number | null>(null);
  const subRef        = useRef<HTMLParagraphElement>(null);
  const ctaRef        = useRef<HTMLDivElement>(null);
  const scrollHintRef = useRef<HTMLDivElement>(null);
  const magnetBtnRef  = useRef<HTMLAnchorElement>(null);
  const magnetRafRef  = useRef<number | null>(null);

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

  useEffect(() => {
    triggerZoomOut();
    safetyTimerRef.current = setTimeout(() => {
      if (zoomedInRef.current) triggerZoomOut();
      safetyTimerRef.current = null;
    }, 3000);
    return () => { if (safetyTimerRef.current) clearTimeout(safetyTimerRef.current); };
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
      target.x = -((e.clientX - rect.left) / rect.width  - 0.5) * 24;
      target.y = -((e.clientY - rect.top)  / rect.height - 0.5) * 18;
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

  /* ── GSAP: sub + CTA + scroll hint entrance ──────────────────── */
  useEffect(() => {
    const tl = gsap.timeline({ delay: 0.6 });
    tl.fromTo(subRef.current,        { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8, ease: "power2.out" })
      .fromTo(ctaRef.current,        { y: 22, opacity: 0 }, { y: 0, opacity: 1, duration: 0.7, ease: "power2.out" }, "-=0.4")
      .fromTo(scrollHintRef.current, { opacity: 0 },        { opacity: 1, duration: 1 }, "-=0.2");
  }, []);

  /* ── Magnetic pull on the primary CTA ────────────────────────── */
  const handleMagnetMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    const btn = magnetBtnRef.current;
    if (!btn) return;
    if (magnetRafRef.current) cancelAnimationFrame(magnetRafRef.current);
    magnetRafRef.current = requestAnimationFrame(() => {
      const rect = btn.getBoundingClientRect();
      const dx = e.clientX - (rect.left + rect.width  / 2);
      const dy = e.clientY - (rect.top  + rect.height / 2);
      const dist = Math.sqrt(dx * dx + dy * dy);
      if (dist < 80) btn.style.transform = `translate(${dx * (1 - dist / 80) * 0.36}px, ${dy * (1 - dist / 80) * 0.36}px)`;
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
          paddingTop:    "clamp(3rem, 8vw, 6rem)",
          paddingBottom: "clamp(4rem, 10vw, 7rem)",
        }}
      >
        {/* ── Full-viewport Spline background ── */}
        <div
          ref={splineWrapRef}
          className="absolute inset-0 w-full h-full"
          style={{ transform: "scale(1.04)", willChange: "transform" }}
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

        {/* Light vignette — readability over Spline */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background: "radial-gradient(ellipse 80% 60% at 50% 50%, rgba(255,255,255,0.12) 0%, transparent 75%)",
          }}
        />

        {/* ── Social-proof pill — top-right, anchored to section ── */}
        <div
          style={{
            position: "absolute",
            top: "2rem",
            right: "clamp(1.5rem, 5vw, 4.5rem)",
            zIndex: 20,
            display: "inline-flex",
            alignItems: "center",
            gap: "0.45rem",
            background: "rgba(255,255,255,0.6)",
            backdropFilter: "blur(12px)",
            WebkitBackdropFilter: "blur(12px)",
            border: "1px solid rgba(255,255,255,0.7)",
            borderRadius: "999px",
            padding: "0.38rem 1.1rem",
            boxShadow: "0 2px 16px rgba(0,0,0,0.06)",
            pointerEvents: "none",
          }}
        >
          <span style={{ fontSize: "0.7rem", color: "#D4AF37" }}>✦</span>
          <span style={{ fontFamily: "var(--app-font-sans)", fontSize: "0.72rem", fontWeight: 500, color: "#374151", letterSpacing: "0.04em" }}>
            Luxury Digital Studio — We Build Digital Assets
          </span>
        </div>

        {/* ══════════════════════════════════════════════════════════
            FRAMED EDITORIAL GRID
            3 columns on desktop ≥ 1024 px:
              [LEFT text right-aligned] | [center spacer] | [RIGHT text left-aligned]
            Single column centered on mobile / tablet < 1024 px
        ══════════════════════════════════════════════════════════ */}
        <div
          className="relative z-10 pointer-events-none w-full"
          style={{
            display: "grid",
            gridTemplateColumns: "1fr clamp(130px, 14vw, 260px) 1fr",
            gridTemplateRows: "auto",
            alignItems: "center",
            padding: "0 clamp(1.5rem, 4vw, 4rem)",
            marginBottom: "clamp(2rem, 4vw, 3rem)",
          }}
        >
          {/* ── Column 1: "WEBSITES THAT" — slides in from left ── */}
          <motion.div
            initial={{ x: -90, opacity: 0 }}
            animate={{ x: 0,   opacity: 1 }}
            transition={{ ...SPRING, delay: 0.35 }}
            style={{ textAlign: "right", paddingRight: "clamp(1rem, 3vw, 3.5rem)" }}
            className="hidden lg:block"
          >
            <h1 style={{ ...HEADLINE_STYLE, color: "#111827" }}>
              <span style={{ display: "block" }}>WEBSITES</span>
              <span style={{ display: "block" }}>THAT</span>
            </h1>
          </motion.div>

          {/* ── Column 2: center spacer — robot shows through ── */}
          <div
            className="hidden lg:block"
            style={{ height: "clamp(280px, 48vh, 560px)" }}
          />

          {/* ── Column 3: "DEFY GRAVITY." — slides in from right ── */}
          <motion.div
            initial={{ x: 90,  opacity: 0 }}
            animate={{ x: 0,   opacity: 1 }}
            transition={{ ...SPRING, delay: 0.35 }}
            style={{ textAlign: "left", paddingLeft: "clamp(1rem, 3vw, 3.5rem)" }}
            className="hidden lg:block"
          >
            <h1 style={{ ...HEADLINE_STYLE }}>
              <span style={{ display: "block", color: "#2D6A4F", fontStyle: "italic", fontWeight: 700 }}>DEFY</span>
              <span style={{ display: "block", color: "#2D6A4F", fontStyle: "italic", fontWeight: 700 }}>GRAVITY.</span>
            </h1>
          </motion.div>

          {/* ── Mobile fallback: single-column centered headline ── */}
          <motion.div
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0,  opacity: 1 }}
            transition={{ ...SPRING, delay: 0.35 }}
            className="lg:hidden col-span-3"
            style={{ textAlign: "center", gridColumn: "1 / -1" }}
          >
            <h1 style={{ ...HEADLINE_STYLE, color: "#111827" }}>
              <span style={{ display: "block" }}>WEBSITES THAT</span>
              <span style={{ display: "block", color: "#2D6A4F", fontStyle: "italic", fontWeight: 700 }}>
                DEFY GRAVITY.
              </span>
            </h1>
          </motion.div>
        </div>

        {/* ── Subheadline + CTA — centered below the grid ── */}
        <div
          className="relative z-10 pointer-events-none"
          style={{ display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center", width: "100%", padding: "0 clamp(1.5rem, 6vw, 4rem)" }}
        >
          <p
            ref={subRef}
            style={{
              fontFamily: "var(--app-font-sans)",
              fontSize: "clamp(0.9rem, 1.4vw, 1.05rem)",
              fontWeight: 400,
              lineHeight: 1.8,
              color: "#4b5563",
              maxWidth: "50ch",
              marginBottom: "clamp(2rem, 4vw, 3rem)",
              opacity: 0,
            }}
          >
            We architect 3D-accelerated digital assets — cinematic, performant,
            and built to turn every visitor into a long-term partner.
          </p>

          <div
            ref={ctaRef}
            className="pointer-events-auto"
            style={{ display: "flex", flexWrap: "wrap", gap: "0.85rem", justifyContent: "center", alignItems: "center", opacity: 0 }}
            onMouseMove={handleMagnetMove}
            onMouseLeave={handleMagnetLeave}
          >
            {/* Primary — solid dark "Inquiries" */}
            <a
              ref={magnetBtnRef}
              href="mailto:theduckiezstore@gmail.com"
              style={{
                display: "inline-flex", alignItems: "center", gap: "0.55rem",
                fontFamily: "var(--app-font-sans)", fontSize: "0.85rem", fontWeight: 600,
                color: "#ffffff", background: "#111827", border: "1px solid #111827",
                borderRadius: "999px", padding: "0.85rem 2rem", textDecoration: "none",
                boxShadow: "0 4px 20px rgba(17,24,39,0.22)",
                transition: "background 0.18s, box-shadow 0.18s", willChange: "transform",
              }}
              onMouseEnter={(e) => { (e.currentTarget as HTMLAnchorElement).style.background = "#1f2937"; (e.currentTarget as HTMLAnchorElement).style.boxShadow = "0 8px 32px rgba(17,24,39,0.32)"; }}
              onMouseLeave={(e) => { (e.currentTarget as HTMLAnchorElement).style.background = "#111827"; (e.currentTarget as HTMLAnchorElement).style.boxShadow = "0 4px 20px rgba(17,24,39,0.22)"; }}
            >
              Inquiries
              <span style={{ display: "inline-flex", alignItems: "center", justifyContent: "center", width: "1.4rem", height: "1.4rem", background: "rgba(255,255,255,0.15)", borderRadius: "50%", fontSize: "0.75rem" }}>↗</span>
            </a>

            {/* Secondary — glass "Start a Project" */}
            <button
              onClick={() => setPortalOpen(true)}
              style={{
                display: "inline-flex", alignItems: "center", gap: "0.5rem",
                fontFamily: "var(--app-font-sans)", fontSize: "0.85rem", fontWeight: 500,
                color: "#111827", background: "rgba(255,255,255,0.45)",
                backdropFilter: "blur(12px)", WebkitBackdropFilter: "blur(12px)",
                border: "1px solid rgba(255,255,255,0.7)", borderRadius: "999px",
                padding: "0.85rem 2rem", cursor: "pointer",
                boxShadow: "0 4px 16px rgba(0,0,0,0.08)", transition: "background 0.18s, box-shadow 0.18s",
              }}
              onMouseEnter={(e) => { (e.currentTarget as HTMLButtonElement).style.background = "rgba(255,255,255,0.72)"; (e.currentTarget as HTMLButtonElement).style.boxShadow = "0 6px 24px rgba(0,0,0,0.12)"; }}
              onMouseLeave={(e) => { (e.currentTarget as HTMLButtonElement).style.background = "rgba(255,255,255,0.45)"; (e.currentTarget as HTMLButtonElement).style.boxShadow = "0 4px 16px rgba(0,0,0,0.08)"; }}
            >
              Start a Project
            </button>

            {/* Ghost link */}
            <a
              href="#projects"
              style={{ display: "inline-flex", alignItems: "center", gap: "0.4rem", fontFamily: "var(--app-font-sans)", fontSize: "0.82rem", fontWeight: 500, color: "#374151", textDecoration: "none", transition: "color 0.18s" }}
              onMouseEnter={(e) => { (e.currentTarget as HTMLAnchorElement).style.color = "#111827"; }}
              onMouseLeave={(e) => { (e.currentTarget as HTMLAnchorElement).style.color = "#374151"; }}
            >
              See Our Work <span style={{ fontSize: "0.75rem" }}>↓</span>
            </a>
          </div>
        </div>

        {/* ── Scroll hint ── */}
        <div
          ref={scrollHintRef}
          className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 pointer-events-none"
          style={{ color: "rgba(55,65,81,0.35)", opacity: 0 }}
        >
          <span style={{ fontFamily: "var(--app-font-sans)", fontSize: "0.6rem", letterSpacing: "0.3em", textTransform: "uppercase" }}>Scroll</span>
          <div style={{ width: "1px", height: "3rem", background: "linear-gradient(to bottom, rgba(55,65,81,0.4), transparent)", animation: "pulse 2s ease-in-out infinite" }} />
        </div>
      </section>
    </>
  );
}
