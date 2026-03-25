import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import ProjectCard, { Project } from "./ProjectCard";

gsap.registerPlugin(ScrollTrigger);

const projects: Project[] = [
  {
    title: "Duck-Knight",
    description:
      "An epic animated short film featuring a heroic duck knight on a quest through a dark fantasy world. Cinematic storytelling with hand-crafted frame-by-frame animation.",
    tags: ["Animation", "Short Film", "Fantasy"],
    year: "2024",
    color: "#F3D066",
    emoji: "🦆",
  },
  {
    title: "Duckiez Arena",
    description:
      "A fast-paced multiplayer game where ducks battle across dynamic arenas. Built with custom physics and responsive controls for ultra-smooth gameplay.",
    tags: ["Game Dev", "Multiplayer", "Unity"],
    year: "2024",
    color: "#F3D066",
    emoji: "⚔️",
  },
  {
    title: "Quack Quest",
    description:
      "A platform adventure game with richly detailed pixel art environments and a compelling narrative about a young duck's journey of self-discovery.",
    tags: ["Platformer", "Pixel Art", "Narrative"],
    year: "2023",
    color: "#F3D066",
    emoji: "🎮",
  },
  {
    title: "Feather & Flame",
    description:
      "An animated web series exploring elemental worlds through the eyes of elemental ducks. Lush visuals, original score, and intricate world-building.",
    tags: ["Web Series", "Animation", "Lore"],
    year: "2023",
    color: "#F3D066",
    emoji: "🔥",
  },
  {
    title: "Midnight Pond",
    description:
      "A cinematic ambient experience — an interactive music video where the viewer explores a mysterious glowing pond at midnight using spatial audio.",
    tags: ["Interactive", "Music", "WebGL"],
    year: "2023",
    color: "#F3D066",
    emoji: "🌙",
  },
  {
    title: "Golden Plumage",
    description:
      "Brand identity & motion design system for Team Duckiez. Includes logo animation, brand book, color palette, and reusable motion primitives.",
    tags: ["Branding", "Motion Design", "Identity"],
    year: "2022",
    color: "#F3D066",
    emoji: "✨",
  },
];

export default function ProjectsSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const headingRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!headingRef.current || !gridRef.current) return;

    gsap.fromTo(
      headingRef.current,
      { y: 80, opacity: 0, rotateX: 10 },
      {
        y: 0,
        opacity: 1,
        rotateX: 0,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: headingRef.current,
          start: "top 85%",
          toggleActions: "play none none reverse",
        },
      }
    );

    const cards = gridRef.current.querySelectorAll(".card-item");
    gsap.fromTo(
      cards,
      { y: 100, opacity: 0, rotateX: 15, scale: 0.93 },
      {
        y: 0,
        opacity: 1,
        rotateX: 0,
        scale: 1,
        duration: 0.85,
        ease: "power3.out",
        stagger: 0.12,
        scrollTrigger: {
          trigger: gridRef.current,
          start: "top 80%",
          toggleActions: "play none none reverse",
        },
      }
    );
  }, []);

  return (
    <section
      id="projects"
      ref={sectionRef}
      className="relative py-32 px-6"
      style={{ background: "#0A0F1E" }}
    >
      {/* Background accent */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 80% 60% at 20% 40%, rgba(243,208,102,0.03) 0%, transparent 60%)",
        }}
      />

      <div className="max-w-7xl mx-auto relative z-10">
        <div ref={headingRef} className="text-center mb-20">
          <div
            className="text-xs font-bold tracking-[0.4em] uppercase mb-4"
            style={{ color: "rgba(243,208,102,0.6)" }}
          >
            ✦ Portfolio
          </div>
          <h2
            className="font-black leading-none mb-5"
            style={{ fontSize: "clamp(2rem, 5vw, 4rem)" }}
          >
            <span className="gold-text">Selected</span>
            <span style={{ color: "#fff" }}> Work</span>
          </h2>
          <p
            className="max-w-lg mx-auto text-base"
            style={{ color: "rgba(243,208,102,0.5)" }}
          >
            From cinematic short films to interactive games — every project is a
            new universe waiting to be explored.
          </p>
        </div>

        <div
          ref={gridRef}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          style={{ perspective: "1000px" }}
        >
          {projects.map((project, i) => (
            <div key={project.title} className="card-item">
              <ProjectCard project={project} index={i} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
