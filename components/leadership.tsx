import { site } from "@/content/site";
import { Section } from "./section";

export function Leadership() {
  return (
    <Section id="leadership" title="Leadership">
      <ul className="grid gap-x-12 md:grid-cols-2">
        {site.leadership.map(({ number, unit, role, org, dates, text }) => (
          <li key={role} className="border-t border-line py-6">
            <p className="flex flex-wrap items-baseline gap-x-2">
              <span className="font-heading text-4xl font-extrabold tracking-tight text-accent-text">
                {number}
              </span>
              <span className="font-semibold">{unit}</span>
            </p>
            <h3 className="mt-3 text-lg">{role}</h3>
            <p className="text-muted">{org}</p>
            <p className="mt-2 max-w-[52ch]">{text}</p>
            <p className="mt-2 font-mono text-sm text-muted">{dates}</p>
          </li>
        ))}
      </ul>
    </Section>
  );
}
