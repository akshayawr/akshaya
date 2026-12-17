import Image from "next/image";
import { site } from "@/content/site";
import { Section } from "./section";

export function Leadership() {
  return (
    <Section id="leadership" title="Leadership">
      <ul className="grid gap-x-12 gap-y-12 md:grid-cols-2">
        {site.leadership.map(({ number, unit, role, org, dates, text, photo }) => (
          <li key={role}>
            <Image
              {...photo}
              alt={photo.alt}
              sizes="(min-width: 768px) 520px, 92vw"
              className="aspect-[3/2] w-full rounded-xl object-cover"
            />
            <p className="mt-5 flex flex-wrap items-baseline gap-x-2">
              <span className="font-heading text-4xl font-extrabold tracking-tight text-accent">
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
