import { site } from "@/content/site";
import { Section } from "./section";

export function Education() {
  return (
    <Section id="education" title="Education and awards">
      <div className="grid gap-x-12 gap-y-10 lg:grid-cols-2">
        <ul className="space-y-6" aria-label="Education">
          {site.education.map(({ school, course, grade, dates }) => (
            <li key={school}>
              <h3 className="text-xl">{school}</h3>
              <p className="mt-1">{course}</p>
              {grade && <p className="font-semibold text-accent">{grade}</p>}
              <p className="mt-1 font-mono text-sm text-muted">{dates}</p>
            </li>
          ))}
        </ul>
        <ul
          aria-label="Awards"
          className="divide-y divide-line self-start rounded-2xl border border-line bg-surface px-5 sm:px-6"
        >
          {site.awards.map(({ award, event, year }) => (
            <li key={event} className="flex items-baseline gap-4 py-4">
              <div className="flex-1">
                <h3 className="text-xl text-accent">{award}</h3>
                <p>{event}</p>
              </div>
              <p className="font-mono text-sm text-muted">{year}</p>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
