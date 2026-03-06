import AnimatedSection from "./AnimatedSection";

interface Project {
  name: string;
  description: string;
  stack: string[];
}

const PROJECTS: Project[] = [
  {
    name: "Autonomous Line-Following Robot",
    description:
      "Designed and built a robot that autonomously navigates a track using IR sensors and a PID control algorithm running on an Arduino Mega.",
    stack: ["Arduino", "C++", "PID Control", "SolidWorks"],
  },
  {
    name: "Smart Home Dashboard",
    description:
      "Full-stack IoT dashboard for monitoring and controlling home sensors and actuators in real time via MQTT and WebSockets.",
    stack: ["React", "Node.js", "MQTT", "Tailwind CSS"],
  },
  {
    name: "Robotic Arm Inverse Kinematics Simulator",
    description:
      "A Python-based simulator for visualizing and computing inverse kinematics of a 3-DOF robotic arm with a real-time 3D viewport.",
    stack: ["Python", "NumPy", "Matplotlib", "Kinematics"],
  },
];

export default function Projects() {
  return (
    <AnimatedSection
      id="projects"
      className="mx-auto max-w-6xl px-6 py-24"
    >
      <h2 className="text-3xl font-bold text-white">Projects</h2>
      <div className="mt-1 h-1 w-12 rounded-full bg-[#38bdf8]" />

      <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {PROJECTS.map((project) => (
          <div
            key={project.name}
            className="group rounded-xl border border-white/10 bg-[#111827] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#38bdf8]/40 hover:shadow-lg hover:shadow-[#38bdf8]/5"
          >
            <h3 className="text-lg font-semibold text-white">
              {project.name}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[#94a3b8]">
              {project.description}
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              {project.stack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-full border border-[#38bdf8]/30 px-3 py-1 text-xs text-[#38bdf8]"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </AnimatedSection>
  );
}
