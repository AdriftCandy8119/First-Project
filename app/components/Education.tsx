import AnimatedSection from "./AnimatedSection";

export default function Education() {
  return (
    <AnimatedSection
      id="education"
      className="mx-auto max-w-3xl px-6 py-24"
    >
      <h2 className="text-3xl font-bold text-white">Education</h2>
      <div className="mt-1 h-1 w-12 rounded-full bg-[#38bdf8]" />

      <div className="mt-8 rounded-xl border border-white/10 bg-[#111827] p-6">
        <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
          <h3 className="text-lg font-semibold text-white">
            University of Windsor
          </h3>
          <span className="text-sm text-[#38bdf8]">2024 &ndash; 2029</span>
        </div>
        <p className="mt-2 text-[#94a3b8]">
          Bachelor of Engineering &mdash; Mechatronics
        </p>
      </div>
    </AnimatedSection>
  );
}
