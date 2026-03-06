import AnimatedSection from "./AnimatedSection";

export default function About() {
  return (
    <AnimatedSection
      id="about"
      className="mx-auto max-w-3xl px-6 py-24"
    >
      <h2 className="text-3xl font-bold text-white">About Me</h2>
      <div className="mt-1 h-1 w-12 rounded-full bg-[#38bdf8]" />

      <p className="mt-6 leading-relaxed text-[#94a3b8]">
        I&apos;m a Mechatronics Engineering student at the University of Windsor
        with a passion for designing systems that bridge mechanical, electrical,
        and software disciplines. I enjoy turning ideas into working prototypes
        — from embedded firmware to full-stack web apps. When I&apos;m not
        studying or building projects, you&apos;ll find me exploring new
        technologies, contributing to open-source, or tinkering with hardware.
      </p>
    </AnimatedSection>
  );
}
