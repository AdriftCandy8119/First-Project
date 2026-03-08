import AnimatedSection from "./AnimatedSection";

interface EducationEntry {
  school: string;
  date: string;
  degree: string;
}

const EDUCATION: EducationEntry[] = [
  {
    school: "University of Windsor",
    date: "2024 \u2013 2029",
    degree: "Bachelor of Engineering \u2014 Mechatronics",
  },
  {
    school: "Your High School Name",
    date: "2020 \u2013 2024",
    degree: "High School Diploma",
  },
];

export default function Education() {
  return (
    <AnimatedSection
      id="education"
      className="mx-auto max-w-3xl px-6 py-24"
    >
      <h2 className="text-3xl font-bold text-foreground">Education</h2>
      <div className="mt-1 h-1 w-12 rounded-full bg-accent" />

      <div className="mt-8 flex flex-col gap-6">
        {EDUCATION.map((entry) => (
          <div
            key={entry.school}
            className="rounded-xl border border-border bg-surface p-6 transition-colors duration-200 hover:border-accent/40"
          >
            <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
              <h3 className="text-lg font-semibold text-foreground">
                {entry.school}
              </h3>
              <span className="text-sm text-accent-light">{entry.date}</span>
            </div>
            <p className="mt-2 text-muted">{entry.degree}</p>
          </div>
        ))}
      </div>
    </AnimatedSection>
  );
}
