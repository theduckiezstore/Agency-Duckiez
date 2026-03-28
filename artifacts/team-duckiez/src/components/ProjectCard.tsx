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
    </Tilt>
  );
}
