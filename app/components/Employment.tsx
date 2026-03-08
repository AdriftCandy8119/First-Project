import AnimatedSection from "./AnimatedSection";

interface Job {
  title: string;
  company: string;
  date: string;
  responsibilities: string[];
}

const JOBS: Job[] = [
  {
    title: "Your Job Title",
    company: "Company Name",
    date: "May 2025 – Present",
    responsibilities: [
      "Responsibility or achievement description goes here.",
      "Another key responsibility or accomplishment.",
      "Third bullet point describing your impact.",
    ],
  },
  {
    title: "Another Job Title",
    company: "Another Company",
    date: "Jun 2024 – Apr 2025",
    responsibilities: [
      "Responsibility or achievement description goes here.",
      "Another key responsibility or accomplishment.",
    ],
  },
  {
    title: "Previous Position",
    company: "Previous Company",
    date: "Sep 2023 – May 2024",
    responsibilities: [
      "Responsibility or achievement description goes here.",
      "Another key responsibility or accomplishment.",
    ],
  },
];

export default function Employment() {
  return (
    <AnimatedSection
      id="employment"
      className="mx-auto max-w-3xl px-6 py-24"
    >
      <h2 className="text-3xl font-bold text-foreground">Employment</h2>
      <div className="mt-1 h-1 w-12 rounded-full bg-accent" />

      <div className="relative mt-8 ml-4 border-l-2 border-border pl-8">
        {JOBS.map((job, i) => (
          <div key={i} className="relative mb-10 last:mb-0">
            {/* Timeline dot */}
            <div className="absolute -left-[calc(2rem+5px)] top-1.5 h-3 w-3 rounded-full border-2 border-accent bg-background" />

            <div className="rounded-xl border border-border bg-surface p-6 transition-colors duration-200 hover:border-accent/40">
              <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
                <h3 className="text-lg font-semibold text-foreground">
                  {job.title}
                </h3>
                <span className="text-sm text-accent-light">{job.date}</span>
              </div>
              <p className="mt-1 text-sm font-medium text-muted">
                {job.company}
              </p>
              <ul className="mt-3 space-y-1.5">
                {job.responsibilities.map((item, j) => (
                  <li
                    key={j}
                    className="flex items-start gap-2 text-sm text-muted"
                  >
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent/50" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>
    </AnimatedSection>
  );
}
