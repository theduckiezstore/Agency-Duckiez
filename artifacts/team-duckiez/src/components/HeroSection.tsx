import { useEffect, useRef, useState, useCallback, Suspense, lazy } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import ProjectInitializationPortal from "./ProjectInitializationPortal";
import SplineErrorBoundary from "./SplineErrorBoundary";

const Spline = lazy(() => import("@splinetool/react-spline"));

gsap.registerPlugin(ScrollTrigger);

export default function HeroSection() {
  const [portalOpen, setPortalOpen] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);
  const logoRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLDivElement>(null);
  const subRef = useRef<HTMLDivElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const scrollHintRef = useRef<HTMLDivElement>(null);
  const magnetBtnRef = useRef<HTMLButtonElement>(null);
  const magnetRafRef = useRef<number | null>(null);
  const splineWrapRef = useRef<HTMLDivElement>(null);
  const splineRafRef = useRef<number | null>(null);

  // Cursor-driven parallax on the Spline scene
  useEffect(() => {
    const section = sectionRef.current;
    const wrap = splineWrapRef.current;
    if (!section || !wrap) return;

    const target = { x: 0, y: 0 };
    const current = { x: 0, y: 0 };
    let active = false;

    const animate = () => {
      current.x += (target.x - current.x) * 0.08;
      current.y += (target.y - current.y) * 0.08;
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
      if (
        e.clientX < rect.left ||
        e.clientX > rect.right ||
        e.clientY < rect.top ||
        e.clientY > rect.bottom
      )
        return;
      const nx = (e.clientX - rect.left) / rect.width - 0.5;
      const ny = (e.clientY - rect.top) / rect.height - 0.5;
      target.x = -nx * 28;
      target.y = -ny * 22;
      if (!active) {
        active = true;
        splineRafRef.current = requestAnimationFrame(animate);
      }
    };

    const onLeave = () => {
      target.x = 0;
      target.y = 0;
      if (!active) {
        active = true;
        splineRafRef.current = requestAnimationFrame(animate);
      }
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    section.addEventListener("mouseleave", onLeave);

    return () => {
      window.removeEventListener("mousemove", onMove);
      section.removeEventListener("mouseleave", onLeave);
      if (splineRafRef.current) cancelAnimationFrame(splineRafRef.current);
    };
  }, []);

  useEffect(() => {
    const tl = gsap.timeline({ delay: 0.3 });

    tl.fromTo(
      logoRef.current,
      { scale: 0.6, opacity: 0, y: -30 },
      { scale: 1, opacity: 1, y: 0, duration: 1.2, ease: "back.out(1.7)" }
    )
      .fromTo(
        headlineRef.current,
        { y: 80, opacity: 0, rotateX: 15 },
        { y: 0, opacity: 1, rotateX: 0, duration: 1, ease: "power3.out" },
        "-=0.6"
      )
      .fromTo(
        subRef.current,
        { y: 40, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8, ease: "power2.out" },
        "-=0.5"
      )
      .fromTo(
        ctaRef.current,
        { y: 30, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8, ease: "power2.out" },
        "-=0.4"
      )
      .fromTo(
        scrollHintRef.current,
        { opacity: 0 },
        { opacity: 1, duration: 1 },
        "-=0.2"
      );

    gsap.to(headlineRef.current, {
      scrollTrigger: {
        trigger: sectionRef.current,
        start: "top top",
        end: "bottom top",
        scrub: true,
      },
      yPercent: -20,
      ease: "none",
    });

    gsap.to(logoRef.current, {
      scrollTrigger: {
        trigger: sectionRef.current,
        start: "top top",
        end: "bottom top",
        scrub: true,
      },
      yPercent: -35,
      ease: "none",
    });
  }, []);

  const handleMagnetMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    const btn = magnetBtnRef.current;
    if (!btn) return;
    if (magnetRafRef.current) cancelAnimationFrame(magnetRafRef.current);
    magnetRafRef.current = requestAnimationFrame(() => {
      const rect = btn.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const dx = e.clientX - cx;
      const dy = e.clientY - cy;
      const dist = Math.sqrt(dx * dx + dy * dy);
      const radius = 80;
      if (dist < radius) {
        const pull = 1 - dist / radius;
        btn.style.transform = `translate(${dx * pull * 0.38}px, ${dy * pull * 0.38}px)`;
      }
    });
  }, []);

  const handleMagnetLeave = useCallback(() => {
    const btn = magnetBtnRef.current;
    if (!btn) return;
    btn.style.transition = "transform 0.4s cubic-bezier(0.34,1.4,0.64,1)";
    btn.style.transform = "translate(0,0)";
    setTimeout(() => {
      if (btn) btn.style.transition = "";
    }, 400);
  }, []);

  return (
    <>
      <ProjectInitializationPortal isOpen={portalOpen} onClose={() => setPortalOpen(false)} />
      <section
        ref={sectionRef}
        className="relative w-full min-h-[calc(100vh-64px)] mt-16 flex items-center justify-center overflow-hidden py-20 pb-36"
        style={{ background: "#121212" }}
      >
        {/* 3D Spline scene as background */}
        <div
          ref={splineWrapRef}
          className="absolute inset-0 w-full h-full"
          style={{
            transform: "scale(1.04)",
            transition: "transform 0.6s cubic-bezier(0.22, 1, 0.36, 1)",
            willChange: "transform",
          }}
        >
          <SplineErrorBoundary>
            <Suspense fallback={<div className="w-full h-full" style={{ background: "#121212" }} />}>
              <Spline
                scene="https://prod.spline.design/znmXDY51P9Wbp6Hu/scene.splinecode"
                style={{ width: "100%", height: "100%" }}
              />
            </Suspense>
          </SplineErrorBoundary>
        </div>

        {/* Soft gold radial glow on top of scene */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "radial-gradient(ellipse 60% 50% at 50% 60%, rgba(243,208,102,0.07) 0%, transparent 70%)",
          }}
        />

        {/* UI content overlay — pieterkoopt-inspired: max negative space, type as hero */}
        <div
          className="relative z-10 pointer-events-none"
          style={{
            width: "100%",
            padding: "0 clamp(1.5rem, 6vw, 6rem)",
            display: "flex",
            flexDirection: "column",
            alignItems: "flex-start",
          }}
        >
          <div ref={logoRef} className="float-animation mb-16 perspective-container" />

          <div ref={headlineRef} className="perspective-container w-full">
            <div
              style={{
                fontFamily: "var(--app-font-sans)",
                fontSize: "0.65rem",
                letterSpacing: "0.42em",
                textTransform: "uppercase",
                color: "rgba(212,175,55,0.5)",
                marginBottom: "clamp(1.5rem, 3vw, 2.5rem)",
              }}
            >
              ✦ Creative Studio
            </div>
            <h1
              style={{
                fontFamily: "var(--app-font-serif)",
                fontSize: "clamp(4.5rem, 12vw, 11rem)",
                fontWeight: 900,
                lineHeight: 0.92,
                letterSpacing: "-0.02em",
                textTransform: "uppercase",
                marginBottom: "clamp(2rem, 4vw, 3.5rem)",
              }}
            >
              <span className="gold-text block">TEAM</span>
              <span style={{ color: "#FDFDFD" }} className="block">DUCKIEZ</span>
            </h1>
          </div>

          <p
            ref={subRef}
            style={{
              fontFamily: "var(--app-font-sans)",
              fontSize: "clamp(0.85rem, 1.2vw, 1rem)",
              letterSpacing: "0.04em",
              color: "rgba(212,175,55,0.5)",
              maxWidth: "38ch",
              lineHeight: 1.8,
              marginBottom: "clamp(2.5rem, 5vw, 4rem)",
            }}
          >
            We architect 3D-accelerated digital assets that turn visitors into partners.
          </p>

          <div
            ref={ctaRef}
            className="flex flex-col sm:flex-row gap-4 pointer-events-auto"
            onMouseMove={handleMagnetMove}
            onMouseLeave={handleMagnetLeave}
          >
            <button
              ref={magnetBtnRef}
              onClick={() => setPortalOpen(true)}
              className="cta-btn px-8 py-3 text-sm"
              style={{ border: "none", cursor: "pointer", willChange: "transform" }}
            >
              Start a Project
            </button>
            <a href="#contact" className="outline-btn px-8 py-3 text-sm">
              Get In Touch
            </a>
          </div>
        </div>

        <div
          ref={scrollHintRef}
          className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 pointer-events-none"
          style={{ color: "rgba(243,208,102,0.4)" }}
        >
          <span className="text-xs tracking-[0.3em] uppercase">Scroll</span>
          <div
            className="w-px h-12 mx-auto"
            style={{
              background:
                "linear-gradient(to bottom, rgba(243,208,102,0.5), transparent)",
              animation: "pulse 2s ease-in-out infinite",
            }}
          />
        </div>
      </section>
    </>
  );
}
