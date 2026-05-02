import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import SplineBackground from "./SplineBackground";

const projects = [
  { num: "01", title: "Duck-Knight",      tags: ["Animation", "Short Film", "Fantasy"],     year: "2024" },
  { num: "02", title: "Duckiez Arena",    tags: ["Game Dev", "Multiplayer", "Unity"],        year: "2024" },
  { num: "03", title: "Quack Quest",      tags: ["Platformer", "Pixel Art", "Narrative"],    year: "2023" },
  { num: "04", title: "Feather & Flame",  tags: ["Web Series", "Animation", "Lore"],         year: "2023" },
  { num: "05", title: "Midnight Pond",    tags: ["Interactive", "Music", "WebGL"],           year: "2023" },
  { num: "06", title: "Golden Plumage",   tags: ["Branding", "Motion Design", "Identity"],   year: "2022" },
];

const ease: [number, number, number, number] = [0.22, 1, 0.36, 1];

function ProjectRow({ project, index }: { project: typeof projects[0]; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 24 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.8, ease, delay: index * 0.07 }}
    >
      <div style={{ height: "1px", background: "rgba(212,175,55,0.1)" }} />
      <div
        className="proj-row"
        style={{
          display: "grid",
          gridTemplateColumns: "4rem 1fr auto auto",
          columnGap: "clamp(1.5rem, 3vw, 4rem)",
          alignItems: "center",
          padding: "clamp(1.4rem, 2.5vw, 2.2rem) 0",
          cursor: "default",
        }}
        onMouseEnter={(e) => {
          const title = e.currentTarget.querySelector(".proj-title") as HTMLElement;
          if (title) title.style.color = "#D4AF37";
        }}
        onMouseLeave={(e) => {
          const title = e.currentTarget.querySelector(".proj-title") as HTMLElement;
          if (title) title.style.color = "#FDFDFD";
        }}
      >
        <style>{`
          @media (max-width: 640px) {
            .proj-row { grid-template-columns: 2.5rem 1fr auto !important; }
            .proj-tags { display: none !important; }
          }
        `}</style>

        {/* Number */}
        <span
          style={{
            fontFamily: "var(--app-font-serif)",
            fontSize: "0.75rem",
            fontWeight: 700,
            color: "rgba(212,175,55,0.3)",
            letterSpacing: "0.08em",
          }}
        >
          {project.num}
        </span>

        {/* Title */}
        <h3
          className="proj-title"
          style={{
            fontFamily: "var(--app-font-serif)",
            fontSize: "clamp(1.3rem, 2.5vw, 2.2rem)",
            fontWeight: 800,
            lineHeight: 1.1,
            color: "#FDFDFD",
            textTransform: "uppercase",
            letterSpacing: "-0.01em",
            transition: "color 0.3s ease",
          }}
        >
          {project.title}
        </h3>

        {/* Tags */}
        <div
          className="proj-tags"
          style={{ display: "flex", gap: "1.5rem", alignItems: "center" }}
        >
          {project.tags.map((tag) => (
            <span
              key={tag}
              style={{
                fontFamily: "var(--app-font-sans)",
                fontSize: "0.62rem",
                letterSpacing: "0.18em",
                textTransform: "uppercase",
                color: "rgba(212,175,55,0.4)",
              }}
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Year */}
        <span
          style={{
            fontFamily: "var(--app-font-sans)",
            fontSize: "0.72rem",
            letterSpacing: "0.12em",
            color: "rgba(253,253,253,0.22)",
          }}
        >
          {project.year}
        </span>
      </div>
    </motion.div>
  );
}

export default function ProjectsSection() {
  const headRef = useRef<HTMLDivElement>(null);
  const headInView = useInView(headRef, { once: true, margin: "-60px" });

  return (
    <section
      id="projects"
      style={{
        position: "relative",
        background: "#0A0A0A",
        padding: "clamp(5rem, 12vw, 10rem) clamp(1.5rem, 6vw, 6rem)",
        overflow: "hidden",
      }}
    >
      {/* Spline 3D background — loads when within 400 px */}
      <SplineBackground />

      <div style={{ position: "relative", zIndex: 10 }}>
        {/* Header */}
        <motion.div
          ref={headRef}
          initial={{ opacity: 0, y: 40 }}
          animate={headInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.9, ease }}
          style={{ marginBottom: "clamp(3rem, 6vw, 5rem)" }}
        >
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
            ✦ Portfolio
          </div>
          <h2
            style={{
              fontFamily: "var(--app-font-serif)",
              fontSize: "clamp(2.8rem, 6vw, 6rem)",
              fontWeight: 900,
              lineHeight: 1.0,
              textTransform: "uppercase",
              letterSpacing: "-0.01em",
            }}
          >
            <span style={{ color: "#D4AF37" }}>Selected</span>{" "}
            <span style={{ color: "#FDFDFD" }}>Work</span>
          </h2>
        </motion.div>

        {/* Project rows */}
        <div>
          {projects.map((p, i) => (
            <ProjectRow key={p.num} project={p} index={i} />
          ))}
          <div style={{ height: "1px", background: "rgba(212,175,55,0.1)" }} />
        </div>
      </div>
    </section>
  );
}
