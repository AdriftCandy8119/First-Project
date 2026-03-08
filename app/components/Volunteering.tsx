import AnimatedSection from "./AnimatedSection";
import Image from "next/image";

interface VolunteerEvent {
  name: string;
  organization: string;
  date: string;
  description: string;
  photos: string[];
}

const EVENTS: VolunteerEvent[] = [
  {
    name: "Event Name One",
    organization: "Organization Name",
    date: "Mar 2025",
    description:
      "Brief description of the volunteering event and your role or contribution.",
    photos: [
      "/images/volunteer-event1-1.jpg",
      "/images/volunteer-event1-2.jpg",
      "/images/volunteer-event1-3.jpg",
      "/images/volunteer-event1-4.jpg",
    ],
  },
  {
    name: "Event Name Two",
    organization: "Another Organization",
    date: "Nov 2024",
    description:
      "Brief description of the volunteering event and your role or contribution.",
    photos: [
      "/images/volunteer-event2-1.jpg",
      "/images/volunteer-event2-2.jpg",
      "/images/volunteer-event2-3.jpg",
    ],
  },
  {
    name: "Event Name Three",
    organization: "Third Organization",
    date: "Jun 2024",
    description:
      "Brief description of the volunteering event and your role or contribution.",
    photos: [
      "/images/volunteer-event3-1.jpg",
      "/images/volunteer-event3-2.jpg",
      "/images/volunteer-event3-3.jpg",
      "/images/volunteer-event3-4.jpg",
    ],
  },
];

export default function Volunteering() {
  return (
    <AnimatedSection
      id="volunteering"
      className="mx-auto max-w-5xl px-6 py-24"
    >
      <h2 className="text-3xl font-bold text-foreground">Volunteering</h2>
      <div className="mt-1 h-1 w-12 rounded-full bg-accent" />

      <div className="mt-10 flex flex-col gap-10">
        {EVENTS.map((event) => (
          <div
            key={event.name}
            className="rounded-xl border border-border bg-surface p-6 transition-colors duration-200 hover:border-accent/40"
          >
            <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
              <h3 className="text-lg font-semibold text-foreground">
                {event.name}
              </h3>
              <span className="text-sm text-accent-light">{event.date}</span>
            </div>
            <p className="mt-1 text-sm font-medium text-muted">
              {event.organization}
            </p>
            <p className="mt-3 text-sm leading-relaxed text-muted">
              {event.description}
            </p>

            {/* Photo collage */}
            <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {event.photos.map((photo, i) => (
                <div
                  key={i}
                  className="relative aspect-square overflow-hidden rounded-lg bg-surface-light"
                >
                  <Image
                    src={photo}
                    alt={`${event.name} photo ${i + 1}`}
                    fill
                    className="object-cover transition-transform duration-300 hover:scale-105"
                  />
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </AnimatedSection>
  );
}
