import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function ContactSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.fromTo(
      contentRef.current,
      { y: 80, opacity: 0, scale: 0.96 },
      {
        y: 0,
        opacity: 1,
        scale: 1,
        duration: 1.1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 75%",
          toggleActions: "play none none reverse",
        },
      }
    );
  }, []);

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="relative py-36 px-6 overflow-hidden"
      style={{ background: "linear-gradient(180deg, #080C18 0%, #0A0F1E 100%)" }}
    >
      {/* Background glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 80% 60% at 50% 50%, rgba(243,208,102,0.06) 0%, transparent 70%)",
        }}
      />

      {/* Decorative rings */}
      <div
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none"
        style={{
          width: "600px",
          height: "600px",
          border: "1px solid rgba(243,208,102,0.05)",
          borderRadius: "50%",
        }}
      />
      <div
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none"
        style={{
          width: "900px",
          height: "900px",
          border: "1px solid rgba(243,208,102,0.03)",
          borderRadius: "50%",
        }}
      />

      <div className="max-w-3xl mx-auto relative z-10 text-center" ref={contentRef}>
        <div
          className="text-xs font-bold tracking-[0.4em] uppercase mb-4"
          style={{ color: "rgba(243,208,102,0.6)" }}
        >
          ✦ Let's Collaborate
        </div>
        <h2
          className="font-black leading-none mb-6"
          style={{ fontSize: "clamp(2.2rem, 6vw, 5rem)" }}
        >
          <span className="gold-text">Ready to</span>
          <br />
          <span style={{ color: "#fff" }}>Make Magic?</span>
        </h2>
        <p
          className="max-w-xl mx-auto text-base leading-relaxed mb-12"
          style={{ color: "rgba(243,208,102,0.5)" }}
        >
          Have a project in mind? Whether it's an animated short, a game, or a
          full creative campaign — we'd love to hear from you and explore what we
          can build together.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
          <a
            href="mailto:hello@teamduckiez.com"
            className="cta-btn px-10 py-4 text-sm"
          >
            Start a Project
          </a>
          <a
            href="https://teamduckiez.vercel.app"
            target="_blank"
            rel="noopener noreferrer"
            className="outline-btn px-10 py-4 text-sm"
          >
            Visit Portfolio
          </a>
        </div>

        <div className="gold-divider mb-10" />

        <div className="flex flex-wrap justify-center gap-8">
          {[
            { label: "Email", value: "hello@teamduckiez.com" },
            { label: "Discord", value: "teamduckiez" },
            { label: "Twitter", value: "@teamduckiez" },
          ].map((contact) => (
            <div key={contact.label} className="text-center">
              <div
                className="text-xs tracking-widest uppercase mb-1"
                style={{ color: "rgba(243,208,102,0.4)" }}
              >
                {contact.label}
              </div>
              <div
                className="text-sm font-medium"
                style={{ color: "#F3D066" }}
              >
                {contact.value}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
