import { useEffect, useRef, useState, useCallback, Suspense, lazy } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import ProjectInitializationPortal from "./ProjectInitializationPortal";
import SplineErrorBoundary from "./SplineErrorBoundary";

const Spline = lazy(() => import("@splinetool/react-spline"));

gsap.registerPlugin(ScrollTrigger);

/* ─── Hero background — light, airy, nature-inspired gradient ─────
   Sky blue → soft mint → pale sage. Mimics the Finsyc aerial scene.
   When Spline loads (post-deploy) it overlays this; in the sandbox
   the gradient alone is the backdrop.                              */
const HERO_BG = `
  linear-gradient(
    160deg,
    #c8e8f8 0%,
    #d6f0ea 30%,
    #e4f5df 62%,
    #eef9e8 100%
  )
`;

export default function HeroSection() {
  const [portalOpen, setPortalOpen]   = useState(false);
  const sectionRef    = useRef<HTMLDivElement>(null);
  const logoRef       = useRef<HTMLDivElement>(null);
  const headlineRef   = useRef<HTMLDivElement>(null);
  const subRef        = useRef<HTMLDivElement>(null);
  const ctaRef        = useRef<HTMLDivElement>(null);
  const scrollHintRef = useRef<HTMLDivElement>(null);
  const magnetBtnRef  = useRef<HTMLAnchorElement>(null);
  const magnetRafRef  = useRef<number | null>(null);
  const splineWrapRef = useRef<HTMLDivElement>(null);
  const splineRafRef  = useRef<number | null>(null);

  /* ── Spline: One-Shot Safety Launch ──────────────────────────────
     splineAppRef   — holds the live Spline app instance after onLoad
     zoomedInRef    — tracks whether the model is still at face-level
     safetyTimerRef — single 3-second fallback; cleared after it runs
  ────────────────────────────────────────────────────────────────── */
  const splineAppRef   = useRef<any>(null);
  const zoomedInRef    = useRef(true);
  const safetyTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const triggerZoomOut = useCallback(() => {
    const app = splineAppRef.current;
    if (!app) return;
    try {
      /* Emit the zoom-out trigger on the Spline scene.
         Event + object names must match what's set inside the Spline editor.
         Adjust these strings if the designer renames them. */
      app.emitEvent("mouseDown", "Zoom Out");
      app.emitEvent("start",     "ZoomOut");
      app.emitEvent("mouseDown", "zoom-out");
    } catch (_) { /* Spline not ready — safety timer will catch it */ }
    zoomedInRef.current = false;
  }, []);

  /* Runs exactly once on mount — no repeating intervals, no watchdogs */
  useEffect(() => {
    /* Primary trigger: fires immediately (catches cases where Spline
       loads fast enough that the onLoad fires before this effect) */
    triggerZoomOut();

    /* Safety timer: single execution at 3 s.
       If the model is still zoomed in (e.g. Spline had a slow start),
       force the zoom-out one final time, then let the timer expire. */
    safetyTimerRef.current = setTimeout(() => {
      if (zoomedInRef.current) {
        triggerZoomOut();
      }
      safetyTimerRef.current = null;   /* self-clear — never runs again */
    }, 3000);

    return () => {
      if (safetyTimerRef.current) clearTimeout(safetyTimerRef.current);
    };
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  /* Cursor parallax on the Spline scene */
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
        active = false;
        splineRafRef.current = null;
        return;
      }
      splineRafRef.current = requestAnimationFrame(animate);
    };

    const onMove = (e: MouseEvent) => {
      const rect = section.getBoundingClientRect();
      if (e.clientX < rect.left || e.clientX > rect.right || e.clientY < rect.top || e.clientY > rect.bottom) return;
      const nx = (e.clientX - rect.left)  / rect.width  - 0.5;
      const ny = (e.clientY - rect.top)   / rect.height - 0.5;
      target.x = -nx * 24;
      target.y = -ny * 18;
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

  /* GSAP entrance + scroll parallax */
  useEffect(() => {
    const tl = gsap.timeline({ delay: 0.35 });
    tl.fromTo(logoRef.current,    { scale: 0.7, opacity: 0, y: -20 }, { scale: 1, opacity: 1, y: 0, duration: 1.1, ease: "back.out(1.7)" })
      .fromTo(headlineRef.current,{ y: 60, opacity: 0 },               { y: 0, opacity: 1, duration: 0.95, ease: "power3.out" }, "-=0.55")
      .fromTo(subRef.current,     { y: 35, opacity: 0 },               { y: 0, opacity: 1, duration: 0.8,  ease: "power2.out" }, "-=0.5")
      .fromTo(ctaRef.current,     { y: 25, opacity: 0 },               { y: 0, opacity: 1, duration: 0.75, ease: "power2.out" }, "-=0.4")
      .fromTo(scrollHintRef.current, { opacity: 0 },                   { opacity: 1, duration: 1 }, "-=0.2");

    gsap.to(headlineRef.current, {
      scrollTrigger: { trigger: sectionRef.current, start: "top top", end: "bottom top", scrub: true },
      yPercent: -18, ease: "none",
    });
    gsap.to(logoRef.current, {
      scrollTrigger: { trigger: sectionRef.current, start: "top top", end: "bottom top", scrub: true },
      yPercent: -30, ease: "none",
    });
  }, []);

  /* Magnetic CTA */
  const handleMagnetMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    const btn = magnetBtnRef.current;
    if (!btn) return;
    if (magnetRafRef.current) cancelAnimationFrame(magnetRafRef.current);
    magnetRafRef.current = requestAnimationFrame(() => {
      const rect  = btn.getBoundingClientRect();
      const cx    = rect.left + rect.width  / 2;
      const cy    = rect.top  + rect.height / 2;
      const dx    = e.clientX - cx;
      const dy    = e.clientY - cy;
      const dist  = Math.sqrt(dx * dx + dy * dy);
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
          alignItems: "center",
          justifyContent: "center",
          paddingTop: "clamp(4rem, 10vw, 7rem)",
          paddingBottom: "clamp(5rem, 12vw, 9rem)",
        }}
      >
        {/* Spline 3D — transparent over gradient; only visible post-deploy */}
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
                  /* Immediately zoom out the moment the scene is ready */
                  triggerZoomOut();
                }}
              />
            </Suspense>
          </SplineErrorBoundary>
        </div>

        {/* Soft light vignette — keeps text legible over any Spline content */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background: "radial-gradient(ellipse 80% 60% at 50% 50%, rgba(255,255,255,0.18) 0%, transparent 75%)",
          }}
        />

        {/* Social-proof pill — direct child of section so absolute pos works correctly */}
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

        {/* ── Content — centered, Finsyc-style ── */}
        <div
          className="relative z-10 pointer-events-none"
          style={{
            width: "100%",
            maxWidth: "860px",
            padding: "0 clamp(1.5rem, 6vw, 4rem)",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            textAlign: "center",
          }}
        >
          {/* Invisible float target for GSAP */}
          <div ref={logoRef} />

          {/* Headline */}
          <div ref={headlineRef} style={{ marginBottom: "clamp(1.25rem, 2.5vw, 2rem)" }}>
            <h1
              style={{
                fontFamily: "var(--app-font-serif)",
                fontSize: "clamp(3rem, 8vw, 7rem)",
                fontWeight: 900,
                lineHeight: 1.0,
                letterSpacing: "-0.025em",
                color: "#111827",
                margin: 0,
              }}
            >
              <span style={{ display: "block" }}>Websites That</span>
              <span
                style={{
                  display: "block",
                  fontStyle: "italic",
                  color: "#2D6A4F",               /* deep nature green — echoes the gradient */
                  fontWeight: 700,
                }}
              >
                Defy Gravity.
              </span>
            </h1>
          </div>

          {/* Subheadline */}
          <p
            ref={subRef}
            style={{
              fontFamily: "var(--app-font-sans)",
              fontSize: "clamp(0.95rem, 1.5vw, 1.1rem)",
              fontWeight: 400,
              lineHeight: 1.8,
              color: "#4b5563",
              maxWidth: "52ch",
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
            {/* Primary — solid dark "Inquiries" with arrow */}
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
                boxShadow: "0 4px 20px rgba(17,24,39,0.22)",
                transition: "background 0.18s, box-shadow 0.18s",
                willChange: "transform",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLAnchorElement).style.background   = "#1f2937";
                (e.currentTarget as HTMLAnchorElement).style.boxShadow    = "0 8px 32px rgba(17,24,39,0.32)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLAnchorElement).style.background   = "#111827";
                (e.currentTarget as HTMLAnchorElement).style.boxShadow    = "0 4px 20px rgba(17,24,39,0.22)";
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
                background: "rgba(255,255,255,0.45)",
                backdropFilter: "blur(12px)",
                WebkitBackdropFilter: "blur(12px)",
                border: "1px solid rgba(255,255,255,0.7)",
                borderRadius: "999px",
                padding: "0.85rem 2rem",
                cursor: "pointer",
                boxShadow: "0 4px 16px rgba(0,0,0,0.08)",
                transition: "background 0.18s, box-shadow 0.18s",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLButtonElement).style.background  = "rgba(255,255,255,0.72)";
                (e.currentTarget as HTMLButtonElement).style.boxShadow   = "0 6px 24px rgba(0,0,0,0.12)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLButtonElement).style.background  = "rgba(255,255,255,0.45)";
                (e.currentTarget as HTMLButtonElement).style.boxShadow   = "0 4px 16px rgba(0,0,0,0.08)";
              }}
            >
              Start a Project
            </button>

            {/* Tertiary — ghost "See Our Work" */}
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
          className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 pointer-events-none"
          style={{ color: "rgba(55,65,81,0.35)" }}
        >
          <span style={{ fontFamily: "var(--app-font-sans)", fontSize: "0.6rem", letterSpacing: "0.3em", textTransform: "uppercase" }}>
            Scroll
          </span>
          <div
            style={{
              width: "1px",
              height: "3rem",
              background: "linear-gradient(to bottom, rgba(55,65,81,0.4), transparent)",
              animation: "pulse 2s ease-in-out infinite",
            }}
          />
        </div>
      </section>
    </>
  );
}
