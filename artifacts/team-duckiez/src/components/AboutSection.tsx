import { useEffect, useRef, useState } from "react";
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

function HoverWord({ word, emoji }: { word: string; emoji: string }) {
  const [hovered, setHovered] = useState(false);
  return (
    <span
      className="relative inline-block cursor-default"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {hovered && (
        <span
          className="absolute left-1/2 pointer-events-none select-none"
          style={{
            top: "-1.6em",
            transform: "translateX(-50%)",
            fontSize: "1.1em",
            animation: "floatUp 0.4s ease-out forwards",
          }}
        >
          {emoji}
        </span>
      )}
      {word}
    </span>
  );
}

function AnimatedText({
  text,
  emoji,
  className,
  style,
}: {
  text: string;
  emoji: string;
  className?: string;
  style?: React.CSSProperties;
}) {
  return (
    <span className={className} style={style}>
      {text.split(" ").map((word, i, arr) => (
        <span key={i}>
          <HoverWord word={word} emoji={emoji} />
          {i < arr.length - 1 ? " " : ""}
        </span>
      ))}
    </span>
  );
}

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
        x: 0, opacity: 1, duration: 1, ease: "power3.out", stagger: 0.15,
        scrollTrigger: { trigger: contentRef.current, start: "top 80%", toggleActions: "play none none reverse" },
      }
    );
    if (statsRef.current) {
      gsap.fromTo(
        statsRef.current.children,
        { y: 60, opacity: 0, scale: 0.8 },
        {
          y: 0, opacity: 1, scale: 1, duration: 0.8, ease: "back.out(1.4)", stagger: 0.1,
          scrollTrigger: { trigger: statsRef.current, start: "top 80%", toggleActions: "play none none reverse" },
        }
      );
    }
    if (teamRef.current) {
      gsap.fromTo(
        teamRef.current.children,
        { y: 60, opacity: 0 },
        {
          y: 0, opacity: 1, duration: 0.8, ease: "power3.out", stagger: 0.12,
          scrollTrigger: { trigger: teamRef.current, start: "top 80%", toggleActions: "play none none reverse" },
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
      <style>{`
        @keyframes floatUp {
          0% { opacity: 0; transform: translateX(-50%) translateY(4px) scale(0.6); }
          60% { opacity: 1; transform: translateX(-50%) translateY(-8px) scale(1.1); }
          100% { opacity: 1; transform: translateX(-50%) translateY(-10px) scale(1); }
        }
      `}</style>

      <div className="absolute inset-0 pointer-events-none" style={{ background: "radial-gradient(ellipse 70% 50% at 80% 50%, rgba(243,208,102,0.04) 0%, transparent 60%)" }} />

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center mb-24">
          {/* Text — Welcome Letter */}
          <div ref={contentRef}>
            <div className="text-xs font-bold tracking-[0.4em] uppercase mb-4" style={{ color: "rgba(243,208,102,0.6)" }}>
              ✦ Our Story
            </div>
            <h2 className="font-black leading-none mb-8" style={{ fontSize: "clamp(2rem, 4vw, 3.5rem)" }}>
              <span className="gold-text">Built to</span>
              <br />
              <span style={{ color: "#fff" }}>Defy Gravity</span>
            </h2>

            <div
              className="glass-card rounded-xl p-6 mb-6 italic"
              style={{ color: "rgba(243,208,102,0.7)", fontSize: "0.9rem", lineHeight: "1.9", borderLeft: "3px solid rgba(243,208,102,0.3)" }}
            >
              <p className="mb-4">
                <AnimatedText
                  text="I founded this agency because I believe that in a world of static, cookie-cutter websites, every business deserves a digital home that breathes, moves, and defies gravity."
                  emoji="🦆"
                  style={{ color: "rgba(243,208,102,0.75)" }}
                />
              </p>
              <p>
                <AnimatedText
                  text="You aren't just buying a website — you are investing in a Digital Asset. A high-performance tool designed to work for you 24/7 while you focus on what you do best."
                  emoji="✨"
                  style={{ color: "rgba(243,208,102,0.65)" }}
                />
              </p>
            </div>

            <div className="space-y-3 text-sm" style={{ color: "rgba(243,208,102,0.55)" }}>
              {[
                { icon: "🔐", title: "Total Sovereignty", desc: "You own your code, your domain, and your data. We are your architects — this is your fortress." },
                { icon: "⚡", title: "Zero-Friction Promise", desc: "Price changes, new products, location shifts — handled instantly. Your site will never be outdated." },
                { icon: "🏆", title: "Elite Engineering", desc: "From cinematic 3D visuals to lightning-fast edge deployment, senior-level rigor on every pixel." },
              ].map((item) => (
                <div key={item.title} className="flex items-start gap-3">
                  <span className="text-lg shrink-0">{item.icon}</span>
                  <div>
                    <span style={{ color: "#F3D066", fontWeight: 600 }}>{item.title}: </span>
                    {item.desc}
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-6 pt-5" style={{ borderTop: "1px solid rgba(243,208,102,0.1)", color: "rgba(243,208,102,0.5)", fontSize: "0.8rem", fontStyle: "italic" }}>
              — Tony N., Lead Architect · <span style={{ color: "#F3D066" }}>theduckiezstore@gmail.com</span>
            </div>
          </div>

          {/* Team grid */}
          <div ref={teamRef} className="grid grid-cols-2 gap-4">
            {team.map((member) => (
              <div key={member.name} className="glass-card rounded-xl p-6 text-center">
                <div className="text-4xl mb-3">{member.emoji}</div>
                <div className="font-bold text-sm mb-1" style={{ color: "#F3D066" }}>{member.name}</div>
                <div className="text-xs tracking-wider uppercase" style={{ color: "rgba(243,208,102,0.45)" }}>{member.role}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Stats */}
        <div className="gold-divider mb-16" />
        <div ref={statsRef} className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="font-black mb-2 stat-value" style={{ fontSize: "clamp(2rem, 4vw, 3.5rem)" }}>
                {stat.value}
              </div>
              <div className="text-xs tracking-widest uppercase" style={{ color: "rgba(243,208,102,0.5)" }}>
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
