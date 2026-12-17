import Link from "next/link";
import { site, type Page } from "@/content/site";
import { PhotoStack } from "./photo-stack";

/** The home page's way in: one photo cover for each page. */
export function Covers() {
  const pages: Page[] = Object.values(site.pages);

  return (
    <section
      aria-labelledby="covers-heading"
      className="mx-auto max-w-6xl px-4 pt-16 sm:px-8 sm:pt-24"
    >
      <h2 id="covers-heading" className="text-3xl sm:text-4xl">
        Take a look around
      </h2>
      <ul className="mt-8 grid gap-10 md:grid-cols-3 md:gap-12">
        {pages.map(({ href, label, cover }) => (
          <li key={href}>
            <Link
              href={href}
              className="group grid grid-cols-[9rem_1fr] items-center gap-x-6 rounded-xl md:block"
            >
              <span className="relative block">
                <PhotoStack
                  photos={cover.photos}
                  focus={cover.focus}
                  sizes="(min-width: 768px) 330px, 140px"
                  className="aspect-square md:aspect-[4/3]"
                />
                {cover.badge && (
                  <span className="absolute -top-2 left-0 rounded-md bg-accent px-2.5 py-1 text-sm font-semibold text-on-accent">
                    {cover.badge}
                  </span>
                )}
              </span>
              <span className="block md:mt-8">
                <span className="flex items-center gap-2 font-heading text-2xl font-extrabold tracking-tight group-hover:text-accent">
                  {label}
                  <Arrow />
                </span>
                <span className="mt-1 block">{cover.text}</span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}

/** Sends readers on to the next page, so they needn't scroll back up. */
export function NextPage({ href, label }: Page) {
  return (
    <div className="mx-auto max-w-6xl px-4 pt-14 sm:px-8 sm:pt-20">
      <Link
        href={href}
        className="group flex items-center justify-between gap-4 rounded-2xl border border-line bg-surface px-5 py-5 hover:border-current sm:px-8"
      >
        <span>
          <span className="block text-sm text-muted">Next</span>
          <span className="font-heading text-2xl font-extrabold tracking-tight">
            {label}
          </span>
        </span>
        <Arrow />
      </Link>
    </div>
  );
}

function Arrow() {
  return (
    <svg
      viewBox="0 0 20 20"
      width="22"
      height="22"
      aria-hidden="true"
      className="shrink-0 text-accent motion-safe:transition-transform motion-safe:group-hover:translate-x-1"
    >
      <path
        d="M3 10h13m-5-5 5 5-5 5"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
