import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const services = [
  {
    num: "01",
    title: "Animation & Film",
    description:
      "Cinematic 2D/3D animation, character design, storyboarding, and full short film production with professional-grade output.",
    features: ["2D Frame-by-Frame", "3D CGI", "Motion Graphics", "VFX"],
  },
  {
    num: "02",
    title: "Game Development",
    description:
      "End-to-end game development from concept to launch — mechanics, level design, art, audio, and multi-platform deployment.",
    features: ["Unity / Unreal", "Multiplayer", "Mobile & PC", "Level Design"],
  },
  {
    num: "03",
    title: "Interactive Experiences",
    description:
      "WebGL-powered interactive worlds, virtual exhibitions, immersive storytelling, and spatial computing experiences.",
    features: ["WebGL / Three.js", "AR / VR", "Interactive Narrative", "Spatial Audio"],
  },
  {
    num: "04",
    title: "Brand & Motion",
    description:
      "Logo animation, brand identity systems, promotional videos, and social content that makes brands impossible to ignore.",
    features: ["Motion Branding", "Brand Identity", "Promo Videos", "Social Content"],
  },
];

const ease: [number, number, number, number] = [0.22, 1, 0.36, 1];

function ServiceRow({ service, index }: { service: typeof services[0]; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 28 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.85, ease, delay: index * 0.08 }}
    >
      {/* Separator */}
      <div style={{ height: "1px", background: "rgba(212,175,55,0.1)" }} />

      {/* Row */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "5rem 1fr auto",
          columnGap: "clamp(2rem, 4vw, 5rem)",
          alignItems: "start",
          padding: "clamp(2rem, 4vw, 3.5rem) 0",
        }}
        className="svc-row"
      >
        <style>{`
          @media (max-width: 640px) {
            .svc-row { grid-template-columns: 3rem 1fr !important; }
            .svc-tags { display: none !important; }
          }
        `}</style>

        {/* Number */}
        <div
          style={{
            fontFamily: "var(--app-font-serif)",
            fontSize: "clamp(0.8rem, 1.2vw, 1rem)",
            fontWeight: 700,
            color: "rgba(212,175,55,0.35)",
            paddingTop: "0.4rem",
            letterSpacing: "0.06em",
          }}
        >
          {service.num}
        </div>

        {/* Content */}
        <div>
          <h3
            style={{
              fontFamily: "var(--app-font-serif)",
              fontSize: "clamp(1.6rem, 3vw, 2.8rem)",
              fontWeight: 800,
              lineHeight: 1.1,
              letterSpacing: "-0.01em",
              color: "#FDFDFD",
              marginBottom: "1rem",
              textTransform: "uppercase",
            }}
          >
            {service.title}
          </h3>
          <p
            style={{
              fontFamily: "var(--app-font-sans)",
              fontSize: "0.9rem",
              lineHeight: 1.8,
              color: "rgba(253,253,253,0.45)",
              maxWidth: "44ch",
            }}
          >
            {service.description}
          </p>
        </div>

        {/* Tags — right column */}
        <div
          className="svc-tags"
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "0.6rem",
            paddingTop: "0.5rem",
            minWidth: "140px",
          }}
        >
          {service.features.map((f) => (
            <span
              key={f}
              style={{
                fontFamily: "var(--app-font-sans)",
                fontSize: "0.65rem",
                letterSpacing: "0.18em",
                textTransform: "uppercase",
                color: "rgba(212,175,55,0.5)",
              }}
            >
              {f}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

export default function ServicesSection() {
  const headRef = useRef<HTMLDivElement>(null);
  const headInView = useInView(headRef, { once: true, margin: "-60px" });

  return (
    <section
      id="services"
      style={{
        background: "#0D0D0D",
        padding: "clamp(5rem, 12vw, 10rem) clamp(1.5rem, 6vw, 6rem)",
      }}
    >
      {/* Heading row */}
      <motion.div
        ref={headRef}
        initial={{ opacity: 0, y: 40 }}
        animate={headInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.9, ease }}
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "flex-end",
          marginBottom: "clamp(3rem, 6vw, 5rem)",
          flexWrap: "wrap",
          gap: "1.5rem",
        }}
      >
        <div>
          <div
            style={{
              fontFamily: "var(--app-font-sans)",
              fontSize: "0.68rem",
              letterSpacing: "0.38em",
              textTransform: "uppercase",
              color: "rgba(212,175,55,0.55)",
              marginBottom: "1.25rem",
            }}
          >
            ✦ What We Do
          </div>
          <h2
            style={{
              fontFamily: "var(--app-font-serif)",
              fontSize: "clamp(2.8rem, 6vw, 6rem)",
              fontWeight: 900,
              lineHeight: 1.0,
              textTransform: "uppercase",
              letterSpacing: "-0.01em",
              color: "#FDFDFD",
            }}
          >
            Our{" "}
            <span style={{ color: "#D4AF37" }}>Services</span>
          </h2>
        </div>
        <p
          style={{
            fontFamily: "var(--app-font-sans)",
            fontSize: "0.9rem",
            lineHeight: 1.8,
            color: "rgba(253,253,253,0.38)",
            maxWidth: "34ch",
          }}
        >
          Whatever creative vision you have in mind, we have the skill and passion to bring it to life.
        </p>
      </motion.div>

      {/* Service rows */}
      <div>
        {services.map((svc, i) => (
          <ServiceRow key={svc.num} service={svc} index={i} />
        ))}
        {/* Final separator */}
        <div style={{ height: "1px", background: "rgba(212,175,55,0.1)" }} />
      </div>
    </section>
  );
}
