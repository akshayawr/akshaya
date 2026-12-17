import { site } from "@/content/site";
import { Section } from "./section";

export function Experience() {
  return (
    <Section id="experience" title="Experience">
      <ol className="border-l-2 border-line">
        {site.experience.map(({ role, org, dates, impact }) => (
          <li key={org} className="relative pb-10 pl-6 last:pb-0 sm:pl-8">
            <span
              aria-hidden="true"
              className="absolute -left-[7px] top-2 size-3 rounded-full bg-amber"
            />
            <p className="font-mono text-sm text-muted">{dates}</p>
            <h3 className="mt-1 text-xl">{role}</h3>
            <p className="text-muted">{org}</p>
            <p className="mt-2 max-w-[60ch]">{impact}</p>
          </li>
        ))}
      </ol>
    </Section>
  );
}
