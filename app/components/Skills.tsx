import AnimatedSection from "./AnimatedSection";

interface Skill {
  label: string;
  icon: string;
}

const SKILLS: Skill[] = [
  { label: "Python", icon: "🐍" },
  { label: "C / C++", icon: "⚙️" },
  { label: "JavaScript", icon: "🟨" },
  { label: "TypeScript", icon: "🔷" },
  { label: "React", icon: "⚛️" },
  { label: "Next.js", icon: "▲" },
  { label: "MATLAB", icon: "📊" },
  { label: "Arduino", icon: "🔌" },
  { label: "SolidWorks", icon: "🛠️" },
  { label: "Git", icon: "🔀" },
  { label: "Linux", icon: "🐧" },
  { label: "Node.js", icon: "🟩" },
];

export default function Skills() {
  return (
    <AnimatedSection
      id="skills"
      className="mx-auto max-w-4xl px-6 py-24"
    >
      <h2 className="text-3xl font-bold text-white">Skills</h2>
      <div className="mt-1 h-1 w-12 rounded-full bg-[#38bdf8]" />

      <div className="mt-10 grid grid-cols-3 gap-4 sm:grid-cols-4 md:grid-cols-6">
        {SKILLS.map((skill) => (
          <div
            key={skill.label}
            className="flex flex-col items-center gap-2 rounded-xl border border-white/10 bg-[#111827] px-3 py-5 transition-colors duration-200 hover:border-[#38bdf8]/40"
          >
            <span className="text-2xl">{skill.icon}</span>
            <span className="text-center text-xs text-[#94a3b8]">
              {skill.label}
            </span>
          </div>
        ))}
      </div>
    </AnimatedSection>
  );
}
