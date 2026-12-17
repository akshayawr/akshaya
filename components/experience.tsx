import Image from "next/image";
import { site } from "@/content/site";
import { Section } from "./section";

export function Experience() {
  return (
    <Section id="experience" title="Experience" level={1}>
      <ol className="border-l-2 border-line">
        {site.experience.map(({ role, org, dates, impact, photos }) => (
          <li key={org} className="relative pb-10 pl-6 last:pb-0 sm:pl-8">
            <span
              aria-hidden="true"
              className="absolute -left-[7px] top-2 size-3 rounded-full bg-accent"
            />
            <p className="font-mono text-sm text-muted">{dates}</p>
            <h2 className="mt-1 text-xl">{role}</h2>
            <p className="text-muted">{org}</p>
            <p className="mt-2 max-w-[60ch]">{impact}</p>
            {photos.length > 0 && (
              <ul className="mt-5 grid gap-3 sm:grid-cols-3 sm:gap-4">
                {photos.map(({ src, alt, width, height }) => (
                  <li key={src}>
                    <Image
                      src={src}
                      alt={alt}
                      width={width}
                      height={height}
                      sizes="(min-width: 640px) 340px, 85vw"
                      className="aspect-[4/3] w-full rounded-xl object-cover"
                    />
                  </li>
                ))}
              </ul>
            )}
          </li>
        ))}
      </ol>
    </Section>
  );
}
