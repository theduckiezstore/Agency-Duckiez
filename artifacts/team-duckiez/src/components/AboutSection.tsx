import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const stats = [
  { value: "50+", label: "Projects Delivered" },
  { value: "4+", label: "Years of Craft" },
  { value: "10M+", label: "Viewers Reached" },
  { value: "∞", label: "Passion Poured" },
];

const team = [
  { name: "The Director", role: "Creative Lead", emoji: "🦆" },
  { name: "The Animator", role: "Motion & Film", emoji: "🎬" },
  { name: "The Dev Duck", role: "Game & Web", emoji: "💻" },
  { name: "The Composer", role: "Sound & Score", emoji: "🎵" },
];

export default function AboutSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const statsRef = useRef<HTMLDivElement>(null);
  const teamRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!contentRef.current) return;

    gsap.fromTo(
      contentRef.current.children,
      { x: -80, opacity: 0 },
      {
        x: 0,
        opacity: 1,
        duration: 1,
        ease: "power3.out",
        stagger: 0.15,
        scrollTrigger: {
          trigger: contentRef.current,
          start: "top 80%",
          toggleActions: "play none none reverse",
        },
      }
    );

    if (statsRef.current) {
      gsap.fromTo(
        statsRef.current.children,
        { y: 60, opacity: 0, scale: 0.8 },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 0.8,
          ease: "back.out(1.4)",
          stagger: 0.1,
          scrollTrigger: {
            trigger: statsRef.current,
            start: "top 80%",
            toggleActions: "play none none reverse",
          },
        }
      );
    }

    if (teamRef.current) {
      gsap.fromTo(
        teamRef.current.children,
        { y: 60, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          ease: "power3.out",
          stagger: 0.12,
          scrollTrigger: {
            trigger: teamRef.current,
            start: "top 80%",
            toggleActions: "play none none reverse",
          },
        }
      );
    }
  }, []);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative py-32 px-6"
      style={{ background: "linear-gradient(180deg, #0A0F1E 0%, #080C18 100%)" }}
    >
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 70% 50% at 80% 50%, rgba(243,208,102,0.04) 0%, transparent 60%)",
        }}
      />

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center mb-24">
          {/* Text */}
          <div ref={contentRef}>
            <div
              className="text-xs font-bold tracking-[0.4em] uppercase mb-4"
              style={{ color: "rgba(243,208,102,0.6)" }}
            >
              ✦ Our Story
            </div>
            <h2
              className="font-black leading-none mb-8"
              style={{ fontSize: "clamp(2rem, 4vw, 3.5rem)" }}
            >
              <span className="gold-text">Born to</span>
              <br />
              <span style={{ color: "#fff" }}>Create Worlds</span>
            </h2>
            <p
              className="text-base leading-loose mb-5"
              style={{ color: "rgba(243,208,102,0.55)" }}
            >
              Team Duckiez is a collective of animators, game developers, and
              storytellers united by a single mission: to create experiences that
              stay with you long after the screen goes dark.
            </p>
            <p
              className="text-base leading-loose"
              style={{ color: "rgba(243,208,102,0.45)" }}
            >
              From humble beginnings animating rubber ducks in a basement studio,
              we've grown into an award-winning creative studio with a global
              audience and an unstoppable love for the craft.
            </p>
          </div>

          {/* Team grid */}
          <div
            ref={teamRef}
            className="grid grid-cols-2 gap-4"
          >
            {team.map((member) => (
              <div
                key={member.name}
                className="glass-card rounded-xl p-6 text-center"
              >
                <div className="text-4xl mb-3">{member.emoji}</div>
                <div
                  className="font-bold text-sm mb-1"
                  style={{ color: "#F3D066" }}
                >
                  {member.name}
                </div>
                <div
                  className="text-xs tracking-wider uppercase"
                  style={{ color: "rgba(243,208,102,0.45)" }}
                >
                  {member.role}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Stats */}
        <div className="gold-divider mb-16" />
        <div
          ref={statsRef}
          className="grid grid-cols-2 md:grid-cols-4 gap-8"
        >
          {stats.map((stat) => (
            <div key={stat.label} className="text-center">
              <div
                className="font-black mb-2 stat-value"
                style={{ fontSize: "clamp(2rem, 4vw, 3.5rem)" }}
              >
                {stat.value}
              </div>
              <div
                className="text-xs tracking-widest uppercase"
                style={{ color: "rgba(243,208,102,0.5)" }}
              >
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
