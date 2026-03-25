import { useEffect, useRef, memo } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const VideoBackground = memo(() => (
  <div className="absolute inset-0 w-full h-full video-mask">
    <video
      autoPlay
      muted
      loop
      playsInline
      className="w-full h-full object-cover"
      style={{ opacity: 0.55 }}
    >
      <source src="/hero.mp4" type="video/mp4" />
    </video>
    <div
      className="absolute inset-0"
      style={{
        background:
          "linear-gradient(135deg, rgba(10,15,30,0.75) 0%, rgba(10,15,30,0.4) 50%, rgba(10,15,30,0.65) 100%)",
      }}
    />
  </div>
));
VideoBackground.displayName = "VideoBackground";

export default function HeroSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const logoRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLDivElement>(null);
  const subRef = useRef<HTMLDivElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const scrollHintRef = useRef<HTMLDivElement>(null);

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

    // Parallax on scroll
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

  return (
    <section
      ref={sectionRef}
      className="relative w-full h-screen flex items-center justify-center overflow-hidden"
      style={{ background: "#0A0F1E" }}
    >
      <VideoBackground />
      {/* Radial glow center */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 60% 50% at 50% 60%, rgba(243,208,102,0.07) 0%, transparent 70%)",
        }}
      />
      <div className="relative z-10 flex flex-col items-center text-center px-6 max-w-5xl">
        {/* Logo with glassmorphism */}
        <div
          ref={logoRef}
          className="float-animation mb-10 perspective-container"
        >
          <div
            className="glass rounded-2xl p-6"
            style={{
              background: "rgba(10, 15, 30, 0.45)",
              backdropFilter: "blur(24px)",
              WebkitBackdropFilter: "blur(24px)",
              border: "1px solid rgba(243, 208, 102, 0.25)",
              boxShadow:
                "0 0 40px rgba(243,208,102,0.15), inset 0 1px 0 rgba(243,208,102,0.1)",
            }}
          >
            <img
              src="/logo.png"
              alt="Team Duckiez Logo"
              className="h-24 w-24 object-contain"
            />
          </div>
        </div>

        {/* Headline */}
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

        {/* Subheadline */}
        <p
          ref={subRef}
          className="max-w-xl mt-4 text-[17px] text-center"
          style={{ color: "rgba(243, 208, 102, 0.6)", letterSpacing: "0.03em" }}
        >We craft effects no one could pass, app everyone  can't wait to try 
        &
        Our main focus is crafting  beautiful websites and 
        landing pages for businesses </p>

        {/* CTA Buttons */}
        <div
          ref={ctaRef}
          className="flex flex-col sm:flex-row gap-4 mt-10"
        >
          <a href="#projects" className="cta-btn px-8 py-3 text-sm">
            View Our Work
          </a>
          <a href="#contact" className="outline-btn px-8 py-3 text-sm">
            Get In Touch
          </a>
        </div>
      </div>
      {/* Scroll hint */}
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
  );
}
