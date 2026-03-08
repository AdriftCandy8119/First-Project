import AnimatedSection from "./AnimatedSection";
import Image from "next/image";

interface Project {
  name: string;
  description: string;
  stack: string[];
  image: string;
}

const PROJECTS: Project[] = [
  {
    name: "Autonomous Line-Following Robot",
    description:
      "Designed and built a robot that autonomously navigates a track using IR sensors and a PID control algorithm running on an Arduino Mega.",
    stack: ["Arduino", "C++", "PID Control", "SolidWorks"],
    image: "/images/project1.jpg",
  },
  {
    name: "Smart Home Dashboard",
    description:
      "Full-stack IoT dashboard for monitoring and controlling home sensors and actuators in real time via MQTT and WebSockets.",
    stack: ["React", "Node.js", "MQTT", "Tailwind CSS"],
    image: "/images/project2.jpg",
  },
  {
    name: "Robotic Arm Inverse Kinematics Simulator",
    description:
      "A Python-based simulator for visualizing and computing inverse kinematics of a 3-DOF robotic arm with a real-time 3D viewport.",
    stack: ["Python", "NumPy", "Matplotlib", "Kinematics"],
    image: "/images/project3.jpg",
  },
];

export default function Projects() {
  return (
    <AnimatedSection
      id="projects"
      className="mx-auto max-w-6xl px-6 py-24"
    >
      <h2 className="text-3xl font-bold text-foreground">Projects</h2>
      <div className="mt-1 h-1 w-12 rounded-full bg-accent" />

      <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {PROJECTS.map((project) => (
          <div
            key={project.name}
            className="group overflow-hidden rounded-xl border border-border bg-surface transition-all duration-300 hover:-translate-y-1 hover:border-accent/40 hover:shadow-lg hover:shadow-accent/5"
          >
            <div className="relative h-48 w-full bg-surface-light">
              <Image
                src={project.image}
                alt={project.name}
                fill
                className="object-cover transition-transform duration-300 group-hover:scale-105"
              />
            </div>
            <div className="p-6">
              <h3 className="text-lg font-semibold text-foreground">
                {project.name}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                {project.description}
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                {project.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full border border-accent/30 px-3 py-1 text-xs text-accent-light"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </AnimatedSection>
  );
}
