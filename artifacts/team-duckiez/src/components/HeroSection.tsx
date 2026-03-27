import { useEffect, useRef, memo, useState, useCallback, Suspense } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import ProjectInitializationPortal from "./ProjectInitializationPortal";
import BallPhysicsCanvas from "./BallPhysicsCanvas";

gsap.registerPlugin(ScrollTrigger);

const VideoBackground = memo(() => {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          video.src = "/hero.mp4";
          video.load();
          video.play().catch(() => {});
          observer.disconnect();
        }
      },
      { threshold: 0.01 }
    );
    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  return (
    <div className="absolute inset-0 w-full h-full video-mask">
      <video
        ref={videoRef}
        autoPlay
        muted
        loop
        playsInline
        preload="none"
        className="w-full h-full object-cover"
        style={{ opacity: 0.55 }}
      />
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(135deg, rgba(10,15,30,0.75) 0%, rgba(10,15,30,0.4) 50%, rgba(10,15,30,0.65) 100%)",
        }}
      />
    </div>
  );
});
VideoBackground.displayName = "VideoBackground";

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

  const handleMagnetMove = useCallback((e: React.MouseEvent<HTMLButtonElement>) => {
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
        className="relative w-full h-[calc(100vh-64px)] mt-16 flex items-center justify-center overflow-hidden"
        style={{ background: "#0A0F1E" }}
      >
        <Suspense fallback={null}>
          <BallPhysicsCanvas />
        </Suspense>
        <VideoBackground />
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "radial-gradient(ellipse 60% 50% at 50% 60%, rgba(243,208,102,0.07) 0%, transparent 70%)",
          }}
        />
        <div className="relative z-10 flex flex-col items-center text-center px-6 max-w-5xl">
          <div
            ref={logoRef}
            className="float-animation mb-10 perspective-container"
          />

          <div ref={headlineRef} className="perspective-container">
            <div
              className="text-xs font-bold tracking-[0.4em] uppercase mb-4"
              style={{ color: "#F3D066", opacity: 0.7 }}
            >
              ✦ Creative Studio
            </div>
            <h1
              className="font-black leading-none mb-4"
              style={{ fontSize: "clamp(2.8rem, 8vw, 7rem)" }}
            >
              <span className="gold-text glow-gold block">TEAM</span>
              <span
                className="block"
                style={{ color: "#fff", letterSpacing: "-0.01em" }}
              >
                DUCKIEZ
              </span>
            </h1>
          </div>

          <p
            ref={subRef}
            className="max-w-xl mt-4 text-[17px] text-center"
            style={{ color: "rgba(243, 208, 102, 0.6)", letterSpacing: "0.03em" }}
          >
            We architect 3D-accelerated digital assets that turn visitors into partners.
          </p>

          <div
            ref={ctaRef}
            className="flex flex-col sm:flex-row gap-4 mt-10"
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
          className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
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
