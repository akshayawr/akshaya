import Image from "next/image";
import { site, type Project } from "@/content/site";
import { Section } from "./section";

export function Projects() {
  return (
    <Section id="projects" title="Projects" level={1}>
      <ul className="space-y-6">
        {site.projects.map((project, index) => (
          <li key={project.name} className="rise">
            {/* The first story starts open, so there's something to see. */}
            <ProjectCard {...project} startOpen={index === 0} />
          </li>
        ))}
      </ul>
    </Section>
  );
}

function ProjectCard({
  name,
  context,
  pitch,
  award,
  forSingapore,
  role,
  stack,
  links,
  details,
  images,
  solo,
  startOpen,
}: Project & { startOpen: boolean }) {
  return (
    <article className="rounded-2xl border border-line bg-surface p-5 sm:p-8">
      <div className="grid gap-x-12 gap-y-5 lg:grid-cols-2">
        <div>
          <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
            <h2 className="text-2xl sm:text-3xl">{name}</h2>
            {award && (
              <span className="rounded-md bg-accent px-2.5 py-1 text-sm font-semibold text-on-accent">
                {award}
              </span>
            )}
          </div>
          <p className="mt-1 text-sm text-muted">{context}</p>
          <p className="mt-4 text-lg">{pitch}</p>
          {forSingapore && (
            <p className="mt-3 text-sm font-semibold text-accent">
              Built for Singapore
            </p>
          )}
        </div>

        <div>
          <h3 className="font-sans font-semibold tracking-normal">My part</h3>
          <p className="mt-1">{role}</p>
          <ul
            aria-label="Built with"
            className="mt-4 flex flex-wrap gap-x-4 gap-y-1 font-mono text-sm text-muted"
          >
            {stack.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          {links.length > 0 && (
            <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-1">
              {links.map(({ label, href }) => (
                <li key={href}>
                  <a
                    href={href}
                    className="inline-block py-1 font-semibold underline decoration-accent decoration-2 underline-offset-4 hover:text-accent"
                  >
                    {label}
                    <span className="sr-only"> for {name}</span>
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>

      <details open={startOpen} className="group mt-6 border-t border-line pt-4">
        <summary className="flex w-fit cursor-pointer list-none items-center gap-2 py-1 font-semibold [&::-webkit-details-marker]:hidden">
          <svg
            viewBox="0 0 16 16"
            width="16"
            height="16"
            aria-hidden="true"
            className="text-accent group-open:rotate-90 motion-safe:transition-transform"
          >
            <path
              d="m6 3 5 5-5 5"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          The story
          <span className="sr-only"> behind {name}</span>
        </summary>
        <div className="mt-4 space-y-6">
          <dl className="grid gap-x-10 gap-y-4 lg:grid-cols-3">
            <Detail term="The problem">{details.problem}</Detail>
            <Detail term={solo ? "What I built" : "What we built"}>{details.built}</Detail>
            <Detail term="The result">{details.result}</Detail>
          </dl>
          <div className="grid items-start gap-4 sm:grid-cols-2">
            {images.map(({ src, alt, width, height }) => (
              <div
                key={src}
                className="group/shot overflow-hidden rounded-xl border border-line"
              >
                <Image
                  src={src}
                  alt={alt}
                  width={width}
                  height={height}
                  sizes="(min-width: 1024px) 500px, (min-width: 640px) 45vw, 90vw"
                  className="h-auto w-full motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover/shot:scale-105"
                />
              </div>
            ))}
          </div>
        </div>
      </details>
    </article>
  );
}

function Detail({ term, children }: { term: string; children: string }) {
  return (
    <div>
      <dt className="font-semibold">{term}</dt>
      <dd className="mt-1">{children}</dd>
    </div>
  );
}
