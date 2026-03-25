import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Tilt from "react-parallax-tilt";

gsap.registerPlugin(ScrollTrigger);

const services = [
  {
    icon: "🎬",
    title: "Animation & Film",
    description:
      "Cinematic 2D/3D animation, character design, storyboarding, and full short film production with professional grade output.",
    features: ["2D Frame-by-Frame", "3D CGI", "Motion Graphics", "VFX"],
  },
  {
    icon: "🎮",
    title: "Game Development",
    description:
      "End-to-end game development from concept to launch — mechanics, level design, art, audio, and multi-platform deployment.",
    features: ["Unity / Unreal", "Multiplayer", "Mobile & PC", "Level Design"],
  },
  {
    icon: "🌐",
    title: "Interactive Experiences",
    description:
      "WebGL-powered interactive worlds, virtual exhibitions, immersive storytelling, and spatial computing experiences.",
    features: ["WebGL / Three.js", "AR / VR", "Interactive Narrative", "Spatial Audio"],
  },
  {
    icon: "✨",
    title: "Brand & Motion",
    description:
      "Logo animation, brand identity systems, promotional videos, and social media content that makes brands impossible to ignore.",
    features: ["Motion Branding", "Brand Identity", "Promo Videos", "Social Content"],
  },
];

export default function ServicesSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const headingRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.fromTo(
      headingRef.current,
      { y: 60, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: headingRef.current,
          start: "top 85%",
          toggleActions: "play none none reverse",
        },
      }
    );

    if (cardsRef.current) {
      gsap.fromTo(
        cardsRef.current.children,
        { y: 80, opacity: 0, rotateY: 8 },
        {
          y: 0,
          opacity: 1,
          rotateY: 0,
          duration: 0.9,
          ease: "power3.out",
          stagger: 0.15,
          scrollTrigger: {
            trigger: cardsRef.current,
            start: "top 80%",
            toggleActions: "play none none reverse",
          },
        }
      );
    }
  }, []);

  return (
    <section
      id="services"
      ref={sectionRef}
      className="relative py-32 px-6"
      style={{ background: "#0A0F1E" }}
    >
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 60% 40% at 50% 100%, rgba(243,208,102,0.04) 0%, transparent 60%)",
        }}
      />

      <div className="max-w-7xl mx-auto relative z-10">
        <div ref={headingRef} className="text-center mb-20">
          <div
            className="text-xs font-bold tracking-[0.4em] uppercase mb-4"
            style={{ color: "rgba(243,208,102,0.6)" }}
          >
            ✦ What We Do
          </div>
          <h2
            className="font-black leading-none mb-5"
            style={{ fontSize: "clamp(2rem, 5vw, 4rem)" }}
          >
            <span style={{ color: "#fff" }}>Our </span>
            <span className="gold-text">Services</span>
          </h2>
          <p
            className="max-w-lg mx-auto text-base"
            style={{ color: "rgba(243,208,102,0.5)" }}
          >
            Whatever creative vision you have in mind, we have the skill and
            passion to bring it to life.
          </p>
        </div>

        <div
          ref={cardsRef}
          className="grid grid-cols-1 md:grid-cols-2 gap-6"
          style={{ perspective: "1200px" }}
        >
          {services.map((service) => (
            <Tilt
              key={service.title}
              tiltMaxAngleX={8}
              tiltMaxAngleY={8}
              glareEnable={true}
              glareMaxOpacity={0.06}
              glareColor="#F3D066"
              glarePosition="all"
              glareBorderRadius="12px"
              transitionSpeed={700}
              scale={1.02}
            >
              <div
                className="glass-card rounded-xl p-8 h-full"
                style={{ minHeight: "260px" }}
              >
                <div className="text-4xl mb-5">{service.icon}</div>
                <h3
                  className="text-xl font-bold mb-3"
                  style={{ color: "#F3D066" }}
                >
                  {service.title}
                </h3>
                <p
                  className="text-sm leading-relaxed mb-6"
                  style={{ color: "rgba(243,208,102,0.55)" }}
                >
                  {service.description}
                </p>
                <div className="flex flex-wrap gap-2">
                  {service.features.map((f) => (
                    <span key={f} className="tag-chip">
                      {f}
                    </span>
                  ))}
                </div>
              </div>
            </Tilt>
          ))}
        </div>
      </div>
    </section>
  );
}
