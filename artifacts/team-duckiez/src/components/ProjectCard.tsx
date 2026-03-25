import Tilt from "react-parallax-tilt";

export interface Project {
  title: string;
  description: string;
  tags: string[];
  year: string;
  color: string;
  emoji: string;
}

interface ProjectCardProps {
  project: Project;
  index: number;
}

export default function ProjectCard({ project, index }: ProjectCardProps) {
  return (
    <Tilt
      tiltMaxAngleX={12}
      tiltMaxAngleY={12}
      glareEnable={true}
      glareMaxOpacity={0.08}
      glareColor="#F3D066"
      glarePosition="all"
      glareBorderRadius="12px"
      transitionSpeed={600}
      perspective={1000}
      scale={1.03}
      className="w-full"
    >
      <div
        className="glass-card rounded-xl p-7 cursor-pointer h-full"
        style={{
          background:
            "linear-gradient(135deg, rgba(10,15,30,0.8) 0%, rgba(15,20,40,0.9) 100%)",
          boxShadow:
            index % 2 === 0
              ? "0 8px 40px rgba(243,208,102,0.06)"
              : "0 8px 40px rgba(243,208,102,0.04)",
          minHeight: "280px",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
        }}
      >
        <div>
          <div className="flex items-start justify-between mb-5">
            <span className="text-4xl">{project.emoji}</span>
            <span
              className="text-xs tracking-widest uppercase"
              style={{ color: "rgba(243,208,102,0.45)" }}
            >
              {project.year}
            </span>
          </div>

          <h3
            className="text-xl font-bold mb-3 leading-tight"
            style={{ color: "#F3D066" }}
          >
            {project.title}
          </h3>
          <p
            className="text-sm leading-relaxed"
            style={{ color: "rgba(243,208,102,0.55)" }}
          >
            {project.description}
          </p>
        </div>

        <div className="flex flex-wrap gap-2 mt-6">
          {project.tags.map((tag) => (
            <span key={tag} className="tag-chip">
              {tag}
            </span>
          ))}
        </div>

        <div
          className="mt-6 pt-5 flex items-center gap-2 text-xs font-semibold tracking-widest uppercase"
          style={{
            color: "#F3D066",
            borderTop: "1px solid rgba(243,208,102,0.1)",
          }}
        >
          <span>View Project</span>
          <span style={{ fontSize: "1rem" }}>→</span>
        </div>
      </div>
    </Tilt>
  );
}
